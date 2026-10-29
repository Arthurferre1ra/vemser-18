package task04;

// Não permite saldo negativo e possui um método renderRendimento(double taxa)
public class ContaPoupanca extends ContaBancaria {
    public ContaPoupanca(String titular, String numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa;
            depositar(rendimento);
        } else {
            System.out.println("Taxa de rendimento inválida.");
        }
    }
}
