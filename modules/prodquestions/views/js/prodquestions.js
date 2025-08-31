/**
 * 2011 - 2017 StorePrestaModules SPM LLC.
 *
 * MODULE prodquestions
 *
 * @author    SPM <spm.presto@gmail.com>
 * @copyright Copyright (c) permanent, SPM
 * @license   Addons PrestaShop license limitation
 * @version   1.5.8
 * @link      http://addons.prestashop.com/en/2_community-developer?contributor=790166
 *
 * NOTICE OF LICENSE
 *
 * Don't use this module on several shops. The license provided by PrestaShop Addons
 * for all its modules is valid only once for a single shop.
 */

function prodquestions_open_tab(){
    // for first tab style //
    $.each($('#more_info_tabs li'), function(key, val) {
        $(this).children().removeClass("selected");
    });

    $('#idTab999-my').addClass('selected');

    for(i=0;i < $('#more_info_sheets').children().length;i++){
        $('#more_info_sheets').children(i).addClass("block_hidden_only_for_screen");
    }
    $('#idTab999').removeClass('block_hidden_only_for_screen');

    // for first tab style //


    // for second tab style //
    if($('.nav-tabs').length>0) {

        $.each($('.nav-tabs li'), function (key, val) {
            $(this).removeClass("active");
            $(this).children().removeClass("active"); // for ps 1.7
        });

        $('#idTab999-my').parent().addClass('active');

        for (i = 0; i < $('.tab-content').children().length; i++) {
            $('.tab-content').children(i).removeClass("active");
            $('.tab-content').children(i).removeClass("in");
        }
        $('#idTab999').addClass('in');
        $('#idTab999').addClass('active');
        $('#idTab999-my').addClass('acfield_state_changetive'); // for ps 1.7

    }
    // for second tab style //
}


$(document).ready(function() {

    var is_bug_prodquestions = 0;

    if(is_bug_prodquestions) {

        $('#idTab999-my-click').click(function(){
            setTimeout(function () {
                $('#availability_statut').css('display', 'none');
                $('#add_to_cart').css('display', 'block');


            }, 1000);
        });
    }



    $('#idTab999-my-click').click(function(){

        prodquestions_open_tab();


        $('#button-bottom-add-question').hide(200);
        $('#add-question-form').show(200);

        $('#succes-question').hide();
        $.scrollTo('#idTab999');


    });

});


function show_form_question(par){
    if(par == 1){
        $('#button-bottom-add-question').hide(200);
        $('#add-question-form').show(200);
        $('#succes-question').hide();
    } else {
        $('#button-bottom-add-question').show(200);
        $('#add-question-form').hide(200);
    }
}