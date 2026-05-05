import { Logger } from "./logger.js";

const logger = new Logger();

export function first() {

    logger.count();
    logger.logFile("first file");
    logger.count();
}