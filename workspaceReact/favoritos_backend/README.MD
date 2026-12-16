## Iniciar node
npm init -y

## Instalar la dependencia de express
npm i express

## Instalar la dependencia de typescript
npm i -D typescript @types/express @types/node

## Añadimos los scripts de ejecución
```
    "dev": "tsx watch src/server.js",
    "build": "tsc",
    "start": "node dist/server.ts"
```

## Instalar dependencia de postgres
npm i pg
npm i -D --save-dev @types/pg

## Instalar dependencia para encriptar argon2
npm i argon2

## Validador email zod
npm i zod