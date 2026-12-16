"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
exports.app = (0, express_1.default)();
// endpoint http://localhost:3000/prueba
exports.app.get('/prueba', (req, res) => {
    res.status(200).send('El servidor funciona!!!');
});
exports.app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'OK' });
});
