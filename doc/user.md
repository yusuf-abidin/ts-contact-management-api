# User API Spec

## Register User

Endpoint : POST /api/users

Request Body :
```json
{
  "username" : "ysfabidin",
  "password" : "rahasia",
  "name" : "Yusuf Abidin"
}
```

Response Body (Success) :
```json
{
  "data" : {
    "username" : "ysfabidin",
    "name" : "Yusuf Abidin"
  }
}
```

Response Body (Failed) :

```json
{
  "errors" : "Username must not be empty"
}
```

## Login User

Endpoint : POST /api/users/login

Request Body :
```json
{
  "username" : "ysfabidin",
  "password" : "rahasia"
}
```

Response Body (Success) :
```json
{
  "data" : {
    "username" : "ysfabidin",
    "name" : "Yusuf Abidin",
    "token" : "uuid"
  }
}
```

Response Body (Failed) :

```json
{
  "errors" : "Username or password is wrong"
}
```

## Get User

Endpoint : GET /api/users/current

Request Header : 
- X-API-TOKEN : token

Response Body (Success) :
```json
{
  "data" : {
    "username" : "ysfabidin",
    "name" : "Yusuf Abidin"
  }
}
```

Response Body (Failed) :

```json
{
  "errors" : "Unauthorized"
}
```

## Update User

Endpoint : PATCH /api/users/current

Request Header :
- X-API-TOKEN : token

Request Body :
```json
{
  "password" : "rahasia", //optional
  "name" : "Yusuf Abidin" //optional
}
```

Response Body (Success) :
```json
{
  "data" : {
    "username" : "ysfabidin",
    "name" : "Yusuf Abidin"
  }
}
```

Response Body (Failed) :

```json
{
  "errors" : "Unauthorized"
}
```

## Logout User

Endpoint : DELETE /api/users/current

Request Header :
- X-API-TOKEN : token

Response Body (Success) :
```json
{
  "data" : "OK"
}
```

Response Body (Failed) :

```json
{
  "errors" : "Unauthorized"
}
```