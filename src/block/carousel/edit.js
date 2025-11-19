/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls, MediaPlaceholder, RichText } from '@wordpress/block-editor';
import { PanelBody, RangeControl, ToggleControl, Button, SelectControl, __experimentalBoxControl as BoxControl } from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		media,
		imagesPerView,
		imageGap,
		showNavigation,
		showDots,
		autoplay,
		autoplaySpeed,
		imageHeight,
		customHeight,
		captionPosition,
		captionAlignment,
		captionColor,
		captionBackgroundColor,
		captionFontSize,
		imageShadow,
		shadowIntensity,
		navColor,
		navIconColor,
		dotsColor,
	} = attributes;

	const [ currentIndex, setCurrentIndex ] = useState( 0 );
	const [ editingCaptionIndex, setEditingCaptionIndex ] = useState( null );

	// Calculate total slides based on images per view
	const totalSlides = media.length > 0 ? Math.ceil( media.length / imagesPerView ) : 0;

	// Auto-advance carousel in editor
	useEffect( () => {
		if ( ! autoplay || media.length === 0 ) {
			return;
		}

		const interval = setInterval( () => {
			setCurrentIndex( ( prev ) => ( prev + 1 ) % totalSlides );
		}, autoplaySpeed );

		return () => clearInterval( interval );
	}, [ autoplay, autoplaySpeed, totalSlides, media.length ] );

	const onSelectMedia = ( selectedMedia ) => {
		setAttributes( {
			media: selectedMedia.map( ( item ) => ( {
				id: item.id,
				url: item.url,
				alt: item.alt || '',
				width: item.width,
				height: item.height,
				type: item.type || 'image',
				mime: item.mime || '',
				caption: '',
			} ) ),
		} );
	};

	const updateMediaCaption = ( index, caption ) => {
		const updatedMedia = [ ...media ];
		updatedMedia[ index ] = { ...updatedMedia[ index ], caption };
		setAttributes( { media: updatedMedia } );
	};

	const goToPrevious = () => {
		setCurrentIndex( ( prev ) => ( prev - 1 + totalSlides ) % totalSlides );
	};

	const goToNext = () => {
		setCurrentIndex( ( prev ) => ( prev + 1 ) % totalSlides );
	};

	const goToSlide = ( index ) => {
		setCurrentIndex( index );
	};

	const getHeightStyle = () => {
		if ( imageHeight === 'custom' ) {
			return { height: `${customHeight}px` };
		} else if ( imageHeight === 'vertical' ) {
			return { aspectRatio: '9 / 16' };
		} else if ( imageHeight === 'horizontal' ) {
			return { aspectRatio: '16 / 9' };
		} else if ( imageHeight === 'square' ) {
			return { aspectRatio: '1 / 1' };
		}
		return { aspectRatio: '16 / 9' };
	};

	const getShadowStyle = () => {
		if ( ! imageShadow ) return {};
		
		const shadows = {
			light: '0 2px 8px rgba(0, 0, 0, 0.1)',
			medium: '0 4px 16px rgba(0, 0, 0, 0.15)',
			heavy: '0 8px 24px rgba(0, 0, 0, 0.2)',
		};
		
		return { boxShadow: shadows[ shadowIntensity ] || shadows.medium };
	};

	const blockProps = useBlockProps( {
		className: 'carousel-de-imagens-2025',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Configurações do Layout', 'carousel-de-imagens-2025' ) }>
					<RangeControl
						label={ __( 'Mídias por visualização', 'carousel-de-imagens-2025' ) }
						value={ imagesPerView }
						onChange={ ( value ) => {
							setAttributes( { imagesPerView: value } );
							setCurrentIndex( 0 );
						} }
						min={ 1 }
						max={ 3 }
						step={ 1 }
					/>
					<RangeControl
						label={ __( 'Espaçamento (px)', 'carousel-de-imagens-2025' ) }
						value={ imageGap }
						onChange={ ( value ) => setAttributes( { imageGap: value } ) }
						min={ 0 }
						max={ 60 }
						step={ 5 }
					/>
					<SelectControl
						label={ __( 'Altura das mídias', 'carousel-de-imagens-2025' ) }
						value={ imageHeight }
						options={ [
							{ label: __( 'Automática (16:9)', 'carousel-de-imagens-2025' ), value: 'auto' },
							{ label: __( 'Horizontal (16:9)', 'carousel-de-imagens-2025' ), value: 'horizontal' },
							{ label: __( 'Vertical (9:16)', 'carousel-de-imagens-2025' ), value: 'vertical' },
							{ label: __( 'Quadrado (1:1)', 'carousel-de-imagens-2025' ), value: 'square' },
							{ label: __( 'Personalizada', 'carousel-de-imagens-2025' ), value: 'custom' },
						] }
						onChange={ ( value ) => setAttributes( { imageHeight: value } ) }
					/>
					{ imageHeight === 'custom' && (
						<RangeControl
							label={ __( 'Altura personalizada (px)', 'carousel-de-imagens-2025' ) }
							value={ customHeight }
							onChange={ ( value ) => setAttributes( { customHeight: value } ) }
							min={ 200 }
							max={ 1000 }
							step={ 10 }
						/>
					) }
				</PanelBody>

				<PanelBody title={ __( 'Legendas', 'carousel-de-imagens-2025' ) } initialOpen={ false }>
					<SelectControl
						label={ __( 'Posição das legendas', 'carousel-de-imagens-2025' ) }
						value={ captionPosition }
						options={ [
							{ label: __( 'Abaixo da mídia', 'carousel-de-imagens-2025' ), value: 'below' },
							{ label: __( 'Sobreposta (inferior)', 'carousel-de-imagens-2025' ), value: 'overlay-bottom' },
							{ label: __( 'Sobreposta (centro)', 'carousel-de-imagens-2025' ), value: 'overlay-center' },
						] }
						onChange={ ( value ) => setAttributes( { captionPosition: value } ) }
					/>
					<SelectControl
						label={ __( 'Alinhamento', 'carousel-de-imagens-2025' ) }
						value={ captionAlignment }
						options={ [
							{ label: __( 'Esquerda', 'carousel-de-imagens-2025' ), value: 'left' },
							{ label: __( 'Centro', 'carousel-de-imagens-2025' ), value: 'center' },
							{ label: __( 'Direita', 'carousel-de-imagens-2025' ), value: 'right' },
						] }
						onChange={ ( value ) => setAttributes( { captionAlignment: value } ) }
					/>
					<SelectControl
						label={ __( 'Tamanho da fonte', 'carousel-de-imagens-2025' ) }
						value={ captionFontSize }
						options={ [
							{ label: __( 'Pequeno', 'carousel-de-imagens-2025' ), value: 'small' },
							{ label: __( 'Médio', 'carousel-de-imagens-2025' ), value: 'medium' },
							{ label: __( 'Grande', 'carousel-de-imagens-2025' ), value: 'large' },
						] }
						onChange={ ( value ) => setAttributes( { captionFontSize: value } ) }
					/>
					<SelectControl
						label={ __( 'Cor do texto', 'carousel-de-imagens-2025' ) }
						value={ captionColor }
						options={ [
							{ label: __( 'Contraste', 'carousel-de-imagens-2025' ), value: 'contrast' },
							{ label: __( 'Contraste 2', 'carousel-de-imagens-2025' ), value: 'contrast-2' },
							{ label: __( 'Base', 'carousel-de-imagens-2025' ), value: 'base' },
							{ label: __( 'Base 2', 'carousel-de-imagens-2025' ), value: 'base-2' },
							{ label: __( 'Accent', 'carousel-de-imagens-2025' ), value: 'accent' },
						] }
						onChange={ ( value ) => setAttributes( { captionColor: value } ) }
					/>
					{ captionPosition.startsWith( 'overlay' ) && (
						<SelectControl
							label={ __( 'Cor de fundo', 'carousel-de-imagens-2025' ) }
							value={ captionBackgroundColor }
							options={ [
								{ label: __( 'Base', 'carousel-de-imagens-2025' ), value: 'base' },
								{ label: __( 'Base 2', 'carousel-de-imagens-2025' ), value: 'base-2' },
								{ label: __( 'Contraste', 'carousel-de-imagens-2025' ), value: 'contrast' },
								{ label: __( 'Transparente escuro', 'carousel-de-imagens-2025' ), value: 'dark-transparent' },
								{ label: __( 'Transparente claro', 'carousel-de-imagens-2025' ), value: 'light-transparent' },
							] }
							onChange={ ( value ) => setAttributes( { captionBackgroundColor: value } ) }
						/>
					) }
				</PanelBody>

				<PanelBody title={ __( 'Estilos Visuais', 'carousel-de-imagens-2025' ) } initialOpen={ false }>
					<ToggleControl
						label={ __( 'Ativar sombra nas mídias', 'carousel-de-imagens-2025' ) }
						checked={ imageShadow }
						onChange={ ( value ) => setAttributes( { imageShadow: value } ) }
					/>
					{ imageShadow && (
						<SelectControl
							label={ __( 'Intensidade da sombra', 'carousel-de-imagens-2025' ) }
							value={ shadowIntensity }
							options={ [
								{ label: __( 'Leve', 'carousel-de-imagens-2025' ), value: 'light' },
								{ label: __( 'Média', 'carousel-de-imagens-2025' ), value: 'medium' },
								{ label: __( 'Forte', 'carousel-de-imagens-2025' ), value: 'heavy' },
							] }
							onChange={ ( value ) => setAttributes( { shadowIntensity: value } ) }
						/>
					) }
					<SelectControl
						label={ __( 'Cor de fundo das setas', 'carousel-de-imagens-2025' ) }
						value={ navColor }
						options={ [
							{ label: __( 'Base', 'carousel-de-imagens-2025' ), value: 'base' },
							{ label: __( 'Base 2', 'carousel-de-imagens-2025' ), value: 'base-2' },
							{ label: __( 'Contraste', 'carousel-de-imagens-2025' ), value: 'contrast' },
							{ label: __( 'Accent', 'carousel-de-imagens-2025' ), value: 'accent' },
						] }
						onChange={ ( value ) => setAttributes( { navColor: value } ) }
					/>
					<SelectControl
						label={ __( 'Cor dos ícones das setas', 'carousel-de-imagens-2025' ) }
						value={ navIconColor }
						options={ [
							{ label: __( 'Contraste', 'carousel-de-imagens-2025' ), value: 'contrast' },
							{ label: __( 'Base', 'carousel-de-imagens-2025' ), value: 'base' },
							{ label: __( 'Accent', 'carousel-de-imagens-2025' ), value: 'accent' },
						] }
						onChange={ ( value ) => setAttributes( { navIconColor: value } ) }
					/>
					<SelectControl
						label={ __( 'Cor dos indicadores (dots)', 'carousel-de-imagens-2025' ) }
						value={ dotsColor }
						options={ [
							{ label: __( 'Contraste', 'carousel-de-imagens-2025' ), value: 'contrast' },
							{ label: __( 'Base', 'carousel-de-imagens-2025' ), value: 'base' },
							{ label: __( 'Accent', 'carousel-de-imagens-2025' ), value: 'accent' },
						] }
						onChange={ ( value ) => setAttributes( { dotsColor: value } ) }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Navegação e Autoplay', 'carousel-de-imagens-2025' ) } initialOpen={ false }>
					<ToggleControl
						label={ __( 'Mostrar setas de navegação', 'carousel-de-imagens-2025' ) }
						checked={ showNavigation }
						onChange={ ( value ) => setAttributes( { showNavigation: value } ) }
					/>
					<ToggleControl
						label={ __( 'Mostrar indicadores (pontos)', 'carousel-de-imagens-2025' ) }
						checked={ showDots }
						onChange={ ( value ) => setAttributes( { showDots: value } ) }
					/>
					<ToggleControl
						label={ __( 'Ativar autoplay', 'carousel-de-imagens-2025' ) }
						checked={ autoplay }
						onChange={ ( value ) => setAttributes( { autoplay: value } ) }
					/>
					{ autoplay && (
						<RangeControl
							label={ __( 'Velocidade do autoplay (ms)', 'carousel-de-imagens-2025' ) }
							value={ autoplaySpeed }
							onChange={ ( value ) => setAttributes( { autoplaySpeed: value } ) }
							min={ 1000 }
							max={ 10000 }
							step={ 500 }
						/>
					) }
				</PanelBody>

				{ media.length > 0 && (
					<PanelBody title={ __( 'Gerenciar Mídias', 'carousel-de-imagens-2025' ) }>
						<Button
							variant="secondary"
							isDestructive
							onClick={ () => {
								setAttributes( { media: [] } );
								setCurrentIndex( 0 );
							} }
						>
							{ __( 'Remover todas as mídias', 'carousel-de-imagens-2025' ) }
						</Button>
					</PanelBody>
				) }
			</InspectorControls>

			<div { ...blockProps }>
				{ media.length === 0 ? (
					<MediaPlaceholder
						icon="images-alt2"
						labels={ {
							title: __( 'Carousel de Imagens e Vídeos 2025', 'carousel-de-imagens-2025' ),
							instructions: __(
								'Selecione imagens ou vídeos da biblioteca de mídia para criar seu carousel.',
								'carousel-de-imagens-2025'
							),
						} }
						onSelect={ onSelectMedia }
						accept="image/*,video/*"
						allowedTypes={ [ 'image', 'video' ] }
						multiple
					/>
				) : (
					<div className="carousel-container">
						<div className="carousel-viewport">
							<div
								className="carousel-track"
								style={ {
									transform: `translateX(-${ currentIndex * 100 }%)`,
									gap: `${ imageGap }px`,
								} }
							>
								{ Array.from( { length: totalSlides } ).map( ( _, slideIndex ) => {
									const startIdx = slideIndex * imagesPerView;
									const slideMedia = media.slice( startIdx, startIdx + imagesPerView );

									return (
										<div
											key={ slideIndex }
											className="carousel-slide"
											style={ {
												gap: `${ imageGap }px`,
											} }
										>
											{ slideMedia.map( ( item, itemIndex ) => {
												const globalIndex = startIdx + itemIndex;
												const isVideo = item.type === 'video' || item.mime?.startsWith( 'video/' );

												return (
													<div
														key={ item.id }
														className={ `carousel-media-item caption-position-${ captionPosition }` }
														style={ {
															flex: `0 0 calc((100% - ${ imageGap * ( imagesPerView - 1 ) }px) / ${ imagesPerView })`,
														} }
													>
														<div
															className="carousel-media"
															style={ { ...getHeightStyle(), ...getShadowStyle() } }
														>
															{ isVideo ? (
																<video
																	src={ item.url }
																	controls
																	muted
																	loop
																/>
															) : (
																<img src={ item.url } alt={ item.alt } loading="lazy" />
															) }
															{ captionPosition.startsWith( 'overlay' ) && (
																<div
																	className={ `carousel-caption overlay ${ captionPosition } align-${ captionAlignment } size-${ captionFontSize } color-${ captionColor } bg-${ captionBackgroundColor }` }
																>
																	<RichText
																		tagName="p"
																		value={ item.caption }
																		onChange={ ( value ) => updateMediaCaption( globalIndex, value ) }
																		placeholder={ __( 'Adicione uma legenda...', 'carousel-de-imagens-2025' ) }
																	/>
																</div>
															) }
														</div>
														{ captionPosition === 'below' && (
															<div
																className={ `carousel-caption below align-${ captionAlignment } size-${ captionFontSize } color-${ captionColor }` }
															>
																<RichText
																	tagName="p"
																	value={ item.caption }
																	onChange={ ( value ) => updateMediaCaption( globalIndex, value ) }
																	placeholder={ __( 'Adicione uma legenda...', 'carousel-de-imagens-2025' ) }
																/>
															</div>
														) }
													</div>
												);
											} ) }
										</div>
									);
								} ) }
							</div>
						</div>

						{ showNavigation && totalSlides > 1 && (
							<>
								<button
									className={ `carousel-nav carousel-nav-prev bg-${ navColor }` }
									onClick={ goToPrevious }
									aria-label={ __( 'Mídia anterior', 'carousel-de-imagens-2025' ) }
								>
									<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={ `icon-${ navIconColor }` }>
										<path
											d="M15 18L9 12L15 6"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
								</button>
								<button
									className={ `carousel-nav carousel-nav-next bg-${ navColor }` }
									onClick={ goToNext }
									aria-label={ __( 'Próxima mídia', 'carousel-de-imagens-2025' ) }
								>
									<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={ `icon-${ navIconColor }` }>
										<path
											d="M9 18L15 12L9 6"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
								</button>
							</>
						) }

						{ showDots && totalSlides > 1 && (
							<div className="carousel-dots">
								{ Array.from( { length: totalSlides } ).map( ( _, index ) => (
									<button
										key={ index }
										className={ `carousel-dot color-${ dotsColor } ${ index === currentIndex ? 'active' : '' }` }
										onClick={ () => goToSlide( index ) }
										aria-label={ __( `Ir para slide ${ index + 1 }`, 'carousel-de-imagens-2025' ) }
									/>
								) ) }
							</div>
						) }
					</div>
				) }
			</div>
		</>
	);
}