# ADA Node server example
Server‑to‑server communication wrapper, ensuring that the API key is not exposed to clients and that CORS policies are properly handled.

## Environment file
Create an .env file inside the /server folder

```
/server
 └─ server.js
 └─ .env
```

It should contain the following values

```
PORT=3001 #local port to be used -> has to be used in your client app
ADA_API_BASE_URL=Service_Endpoint_Url_As_Provided_In_Api_Documentation
ADA_API_KEY=Put_Your_Api_Key_Here
```

## Run server

```
npm start
```

### Test it
```
 curl http://localhost:3001/api/postcode?postCode=1010
```

Should return

```
{
    "addresses":[{
        "postCode":1010,
        "cityName":"Wien",
        "subCityName":"Wien",
        ...
    }]
}
```