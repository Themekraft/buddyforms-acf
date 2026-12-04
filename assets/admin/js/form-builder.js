jQuery(document).ready(function(jQuery) {
    jQuery('body').on('change','.bf_acf_field_group_select',function(){
        var field_id = jQuery(this).attr('data-field_id');
        if ( ! field_id ) {
            // BuddyForms 2.10.11 and older strip data-field_id from the builder markup,
            // so read the field ID from the select name: buddyforms_options[form_fields][ID][acf_group].
            var name_match = /\[form_fields\]\[([^\]]+)\]\[acf_group\]/.exec( jQuery(this).attr('name') || '' );
            field_id = name_match ? name_match[1] : '';
        }
        if ( ! field_id ) {
            return;
        }
        jQuery.ajax({
            type: 'POST',
            url: ajaxurl,
            data: {"action": "buddyforms_acf_get_fields", "fields_group_id": this.value, "nonce": buddyformsAcfFormBuilder.nonce },
            success: function(data){
                if ( 'string' === typeof data ) {
                    data = JSON.parse(data);
                }
                jQuery( '.bf_acf_' + field_id ).closest('select').empty()
                jQuery.each(data, function (i, item) {
                    jQuery( '.bf_acf_' + field_id ).closest('select').append(jQuery('<option>', {
                        value: i,
                        text : item
                    }));
                });
            }
        });
    });
});
