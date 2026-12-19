"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./app/config"));
let server;
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield mongoose_1.default.connect(config_1.default.database_url, {
                // Serverless pool sizing: each warm instance owns its own pool and
                // Mongoose defaults maxPoolSize to 100, so a few instances can exhaust
                // the Atlas M0 limit of 500 connections with idle sockets alone.
                maxPoolSize: 5,
                minPoolSize: 0,
                maxIdleTimeMS: 10000,
                serverSelectionTimeoutMS: 5000,
            });
            console.log('Connected with Mongoose !');
            server = app_1.default.listen(config_1.default.port, () => {
                console.log('The server is Running');
            });
        }
        catch (err) {
            console.log(err);
        }
    });
}
main();
