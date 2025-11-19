<?php
/**
 * Plugin Name:       Combox 2026 - Toolbox de Blocos para WordPress
 * Description:       Plugin expansível com blocos Gutenberg de comunicação visual, incluindo carousel de imagens/vídeos, depoimentos e mais. Responsivo, acessível, integrado ao tema Twenty Twenty-Five ou temas Combox. Desenvolvido por Anibal Sá Design com colaboração de TelexAI, Perplexity AI e ChatGPT.
 * Version:           0.3.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Anibal Sá Design · Créditos: TelexAI, Perplexity AI, ChatGPT
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       combox-2026
 *
 * @package combox-2026
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Registra os blocos do plugin usando os metadados dos arquivos block.json de cada bloco.
 * Fácil expansão: basta adicionar nova pasta de bloco em /blocks/.
 */
function combox_2026_register_blocks() {
    $blocks_dir = plugin_dir_path( __FILE__ ) . 'blocks/';
    // Scan todas as subpastas dentro do diretório de blocos
    foreach ( glob( $blocks_dir . '*', GLOB_ONLYDIR ) as $block_folder ) {
        $block_json = $block_folder . '/block.json';
        $build_dir  = $block_folder . '/build/';
        if ( file_exists( $block_json ) && is_dir( $build_dir ) ) {
            register_block_type( $build_dir );
        }
    }
}
add_action( 'init', 'combox_2026_register_blocks' );

/**
 * Enqueue scripts do frontend conforme presença dos blocos.
 * Adapte o slug conforme cada bloco novo que adicionar!
 */
function combox_2026_enqueue_frontend_scripts() {
    // Carousel exemplo
    if ( has_block( 'combox/carousel' ) ) {
        wp_enqueue_script(
            'combox-carousel-frontend',
            plugins_url( 'blocks/carousel/build/view.js', __FILE__ ),
            array(),
            '0.3.0',
            true
        );
    }
    // Exemplos futuros para outros blocos:
    // if ( has_block( 'combox/testimonial' ) ) { ... }
    // if ( has_block( 'combox/cta' ) ) { ... }
}
add_action( 'wp_enqueue_scripts', 'combox_2026_enqueue_frontend_scripts' );
