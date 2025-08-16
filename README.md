## Creare ovviamente il rg e lo sa adeguato

Pubblicare la funzione con 
```
az functionapp create --resource-group wps-rg --consumption-plan-location westeurope --runtime node --functions-version 4 --name kapla-NewsReporter --storage-account kaplasa1
```
e fare il deploy con 

```
func azure functionapp publish kapla-NewsReporter
```

Riferimento
https://learn.microsoft.com/en-us/azure/azure-web-pubsub/reference-functions-bindings?tabs=javascript-v4

```

az provider register --namespace Microsoft.SignalRService
az provider show --namespace Microsoft.SignalRService --query "registrationState"
az signalr create --name signal-r --resource-group wps-rg --sku Free_F1 --location italynorth

az webpubsub create --name KaplaWebPubSub --resource-group wps-rg --location italynorth --sku Standard_S1 --unit-count 
```

