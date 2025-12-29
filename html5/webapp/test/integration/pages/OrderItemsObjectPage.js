sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'html5.test.html5',
            componentId: 'OrderItemsObjectPage',
            contextPath: '/Orders/orderitems'
        },
        CustomPageDefinitions
    );
});