<?php
/**
 * Render callback for Carousel de Imagens 2025
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$media = isset( $attributes['media'] ) ? $attributes['media'] : array();
$images_per_view = isset( $attributes['imagesPerView'] ) ? intval( $attributes['imagesPerView'] ) : 3;
$image_gap = isset( $attributes['imageGap'] ) ? intval( $attributes['imageGap'] ) : 20;
$show_navigation = isset( $attributes['showNavigation'] ) ? $attributes['showNavigation'] : true;
$show_dots = isset( $attributes['showDots'] ) ? $attributes['showDots'] : true;
$autoplay = isset( $attributes['autoplay'] ) ? $attributes['autoplay'] : true;
$autoplay_speed = isset( $attributes['autoplaySpeed'] ) ? intval( $attributes['autoplaySpeed'] ) : 3000;
$image_height = isset( $attributes['imageHeight'] ) ? $attributes['imageHeight'] : 'auto';
$custom_height = isset( $attributes['customHeight'] ) ? intval( $attributes['customHeight'] ) : 400;
$caption_position = isset( $attributes['captionPosition'] ) ? $attributes['captionPosition'] : 'below';
$caption_alignment = isset( $attributes['captionAlignment'] ) ? $attributes['captionAlignment'] : 'center';
$caption_color = isset( $attributes['captionColor'] ) ? $attributes['captionColor'] : 'contrast';
$caption_bg_color = isset( $attributes['captionBackgroundColor'] ) ? $attributes['captionBackgroundColor'] : 'base';
$caption_font_size = isset( $attributes['captionFontSize'] ) ? $attributes['captionFontSize'] : 'medium';
$image_shadow = isset( $attributes['imageShadow'] ) ? $attributes['imageShadow'] : true;
$shadow_intensity = isset( $attributes['shadowIntensity'] ) ? $attributes['shadowIntensity'] : 'medium';
$nav_color = isset( $attributes['navColor'] ) ? $attributes['navColor'] : 'base';
$nav_icon_color = isset( $attributes['navIconColor'] ) ? $attributes['navIconColor'] : 'contrast';
$dots_color = isset( $attributes['dotsColor'] ) ? $attributes['dotsColor'] : 'contrast';

if ( empty( $media ) ) {
	return;
}

$total_slides = ceil( count( $media ) / $images_per_view );

// Build height style
$height_style = '';
if ( $image_height === 'custom' ) {
	$height_style = 'height: ' . esc_attr( $custom_height ) . 'px;';
} elseif ( $image_height === 'vertical' ) {
	$height_style = 'aspect-ratio: 9 / 16;';
} elseif ( $image_height === 'horizontal' ) {
	$height_style = 'aspect-ratio: 16 / 9;';
} elseif ( $image_height === 'square' ) {
	$height_style = 'aspect-ratio: 1 / 1;';
} else {
	$height_style = 'aspect-ratio: 16 / 9;';
}

// Build shadow style
$shadow_style = '';
if ( $image_shadow ) {
	$shadows = array(
		'light'  => '0 2px 8px rgba(0, 0, 0, 0.1)',
		'medium' => '0 4px 16px rgba(0, 0, 0, 0.15)',
		'heavy'  => '0 8px 24px rgba(0, 0, 0, 0.2)',
	);
	$shadow_style = 'box-shadow: ' . ( isset( $shadows[ $shadow_intensity ] ) ? $shadows[ $shadow_intensity ] : $shadows['medium'] ) . ';';
}

$wrapper_attributes = get_block_wrapper_attributes( array(
	'class' => 'carousel-de-imagens-2025',
) );
?>

<div <?php echo $wrapper_attributes; ?>>
	<div 
		class="carousel-container" 
		data-autoplay="<?php echo esc_attr( $autoplay ? 'true' : 'false' ); ?>"
		data-autoplay-speed="<?php echo esc_attr( $autoplay_speed ); ?>"
		tabindex="0"
		role="region"
		aria-label="<?php esc_attr_e( 'Carousel de imagens e vídeos', 'carousel-de-imagens-2025' ); ?>"
	>
		<div class="carousel-viewport">
			<div 
				class="carousel-track" 
				style="gap: <?php echo esc_attr( $image_gap ); ?>px;"
				role="list"
			>
				<?php for ( $slide_index = 0; $slide_index < $total_slides; $slide_index++ ) : ?>
					<?php
					$start_idx = $slide_index * $images_per_view;
					$slide_media = array_slice( $media, $start_idx, $images_per_view );
					?>
					<div 
						class="carousel-slide" 
						style="gap: <?php echo esc_attr( $image_gap ); ?>px;"
						role="listitem"
						aria-label="<?php echo esc_attr( sprintf( __( 'Slide %d de %d', 'carousel-de-imagens-2025' ), $slide_index + 1, $total_slides ) ); ?>"
					>
						<?php foreach ( $slide_media as $item ) : ?>
							<?php
							$is_video = isset( $item['type'] ) && $item['type'] === 'video' || 
										( isset( $item['mime'] ) && strpos( $item['mime'], 'video/' ) === 0 );
							$caption = isset( $item['caption'] ) ? $item['caption'] : '';
							?>
							<div 
								class="carousel-media-item caption-position-<?php echo esc_attr( $caption_position ); ?>"
								style="flex: 0 0 calc((100% - <?php echo esc_attr( $image_gap * ( $images_per_view - 1 ) ); ?>px) / <?php echo esc_attr( $images_per_view ); ?>);"
							>
								<div 
									class="carousel-media"
									style="<?php echo $height_style . ' ' . $shadow_style; ?>"
								>
									<?php if ( $is_video ) : ?>
										<video 
											src="<?php echo esc_url( $item['url'] ); ?>"
											controls
											muted
											loop
											aria-label="<?php echo esc_attr( $item['alt'] ?? __( 'Vídeo do carousel', 'carousel-de-imagens-2025' ) ); ?>"
										></video>
									<?php else : ?>
										<img 
											src="<?php echo esc_url( $item['url'] ); ?>" 
											alt="<?php echo esc_attr( $item['alt'] ?? '' ); ?>"
											loading="lazy"
											width="<?php echo esc_attr( $item['width'] ?? '' ); ?>"
											height="<?php echo esc_attr( $item['height'] ?? '' ); ?>"
										/>
									<?php endif; ?>
									
									<?php if ( ! empty( $caption ) && strpos( $caption_position, 'overlay' ) === 0 ) : ?>
										<div class="carousel-caption overlay <?php echo esc_attr( $caption_position . ' align-' . $caption_alignment . ' size-' . $caption_font_size . ' color-' . $caption_color . ' bg-' . $caption_bg_color ); ?>">
											<p><?php echo wp_kses_post( $caption ); ?></p>
										</div>
									<?php endif; ?>
								</div>
								
								<?php if ( ! empty( $caption ) && $caption_position === 'below' ) : ?>
									<div class="carousel-caption below <?php echo esc_attr( 'align-' . $caption_alignment . ' size-' . $caption_font_size . ' color-' . $caption_color ); ?>">
										<p><?php echo wp_kses_post( $caption ); ?></p>
									</div>
								<?php endif; ?>
							</div>
						<?php endforeach; ?>
					</div>
				<?php endfor; ?>
			</div>
		</div>

		<?php if ( $show_navigation && $total_slides > 1 ) : ?>
			<button 
				class="carousel-nav carousel-nav-prev bg-<?php echo esc_attr( $nav_color ); ?>" 
				aria-label="<?php esc_attr_e( 'Mídia anterior', 'carousel-de-imagens-2025' ); ?>"
				type="button"
			>
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="icon-<?php echo esc_attr( $nav_icon_color ); ?>">
					<path 
						d="M15 18L9 12L15 6" 
						stroke="currentColor" 
						stroke-width="2" 
						stroke-linecap="round" 
						stroke-linejoin="round"
					/>
				</svg>
			</button>
			<button 
				class="carousel-nav carousel-nav-next bg-<?php echo esc_attr( $nav_color ); ?>" 
				aria-label="<?php esc_attr_e( 'Próxima mídia', 'carousel-de-imagens-2025' ); ?>"
				type="button"
			>
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="icon-<?php echo esc_attr( $nav_icon_color ); ?>">
					<path 
						d="M9 18L15 12L9 6" 
						stroke="currentColor" 
						stroke-width="2" 
						stroke-linecap="round" 
						stroke-linejoin="round"
					/>
				</svg>
			</button>
		<?php endif; ?>

		<?php if ( $show_dots && $total_slides > 1 ) : ?>
			<div class="carousel-dots" role="tablist" aria-label="<?php esc_attr_e( 'Navegação do carousel', 'carousel-de-imagens-2025' ); ?>">
				<?php for ( $i = 0; $i < $total_slides; $i++ ) : ?>
					<button 
						class="carousel-dot color-<?php echo esc_attr( $dots_color ); ?> <?php echo $i === 0 ? 'active' : ''; ?>"
						aria-label="<?php echo esc_attr( sprintf( __( 'Ir para slide %d', 'carousel-de-imagens-2025' ), $i + 1 ) ); ?>"
						role="tab"
						aria-selected="<?php echo $i === 0 ? 'true' : 'false'; ?>"
						type="button"
					></button>
				<?php endfor; ?>
			</div>
		<?php endif; ?>
	</div>
</div>