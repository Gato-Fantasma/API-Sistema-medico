"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const medicoRoutes_1 = __importDefault(require("./routes/medicoRoutes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api", medicoRoutes_1.default);
app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000/api/medicos");
});
