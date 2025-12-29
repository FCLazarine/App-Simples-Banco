class ContaBancaria {
  public readonly numero: string;
  public readonly titular: string;
  private saldo: number;

  constructor(numero: string, titular: string, saldoInicial: number = 0) {
    this.numero = numero;
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  public verSaldo(): number {
    return this.saldo;
  }

  public depositar(valor: number): void {
    if (valor <= 0) throw new Error("Depósito deve ser maior que zero.");
    this.saldo += valor;
  }

  public sacar(valor: number): void {
    if (valor <= 0) throw new Error("Saque deve ser maior que zero.");
    if (valor > this.saldo) throw new Error("Saldo insuficiente.");
    this.saldo -= valor;
  }

  public transferir(destino: ContaBancaria, valor: number): void {
    if (valor <= 0) throw new Error("Transferência deve ser maior que zero.");
    this.sacar(valor);
    destino.depositar(valor);
  }
}

// ======= TESTE RÁPIDO (simulação) =======
const contaFernando = new ContaBancaria("1001", "Fernando", 100);
const contaMaria = new ContaBancaria("2002", "Maria", 50);

console.log("Saldo Fernando:", contaFernando.verSaldo());
console.log("Saldo Maria:", contaMaria.verSaldo());

contaFernando.depositar(40);
console.log("Fernando depositou 40. Saldo:", contaFernando.verSaldo());

contaFernando.sacar(30);
console.log("Fernando sacou 30. Saldo:", contaFernando.verSaldo());

contaFernando.transferir(contaMaria, 50);
console.log("Fernando transferiu 50 para Maria.");

console.log("Saldo Fernando:", contaFernando.verSaldo());
console.log("Saldo Maria:", contaMaria.verSaldo());
