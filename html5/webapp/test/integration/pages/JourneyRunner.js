sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"html5/test/html5/test/integration/pages/OrdersList",
	"html5/test/html5/test/integration/pages/OrdersObjectPage",
	"html5/test/html5/test/integration/pages/OrderItemsObjectPage"
], function (JourneyRunner, OrdersList, OrdersObjectPage, OrderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('html5/test/html5') + '/test/flp.html#app-preview',
        pages: {
			onTheOrdersList: OrdersList,
			onTheOrdersObjectPage: OrdersObjectPage,
			onTheOrderItemsObjectPage: OrderItemsObjectPage
        },
        async: true
    });

    return runner;
});

