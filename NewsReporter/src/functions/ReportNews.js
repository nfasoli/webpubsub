const { app, trigger } = require('@azure/functions');

const wpsTrigger = trigger.generic({
    type: 'webPubSubTrigger',
    name: 'request',
    hub: 'news',
    eventName: 'message',
    eventType: 'user'
});


app.generic('message', {
    trigger: wpsTrigger,
    handler: async (request, context) => {
        context.log('Request from: ', request.connectionContext.userId);
        context.log('Request message data: ', request.data);
        context.log('Request message dataType: ', request.dataType);
        return {
            data: {
                message: "Messaggio ricevuto correttamente!"
            },
            dataType: "json"
        };
    }

});
