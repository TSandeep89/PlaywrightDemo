export class Logger {
  private timestamp() {
    return new Date().toISOString();
  }

  info(message: string) {
    console.log(`[INFO] ${this.timestamp()} - ${message}`);
  }

  warn(message: string) {
    console.warn(`[WARN] ${this.timestamp()} - ${message}`);
  }

  error(message: string) {
    console.error(`[ERROR] ${this.timestamp()} - ${message}`);
  }

  debug(message: string) {
    console.debug(`[DEBUG] ${this.timestamp()} - ${message}`);
  }
}
