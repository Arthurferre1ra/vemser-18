package task04;

public class Main {
    public static void main(String[] args) {
        // Criando conta por instância de ContaCorrente e ContaPoupanca
        ContaCorrente contaCorrente = new ContaCorrente("João", "12345-6", 1000.0, 500.0);
        ContaPoupanca contaPoupanca = new ContaPoupanca("Maria", "65432-1", 2000.0);


        // Testando Conta Corrente
        System.out.println("=== Conta Corrente ===");
        contaCorrente.depositar(500.0);
        contaCorrente.sacar(1200.0); // Saque dentro do limite do cheque especial
        contaCorrente.sacar(400.0);  // Saque excedendo o limite do cheque especial

        // Testando Conta Poupança
        System.out.println("\n=== Conta Poupança ===");
        contaPoupanca.depositar(300.0);
        contaPoupanca.sacar(2500.0); // Saque inválido (saldo insuficiente)
        contaPoupanca.renderRendimento(0.05); // Rendimento de 5%

        // Criando conta por scanner (entrada do usuário)
        java.util.Scanner scanner = new java.util.Scanner(System.in);
        System.out.println("=== Criando Conta Corrente ===");
        System.out.print("Digite o nome do titular: ");
        String titularCC = scanner.nextLine();
        System.out.print("Digite o número da conta: ");
        String numeroContaCC = scanner.nextLine();
        System.out.print("Digite o saldo inicial: ");
        double saldoCC = scanner.nextDouble();
        System.out.print("Digite o limite do cheque especial: ");
        double limiteChequeEspecial = scanner.nextDouble();
        ContaCorrente contaCorrenteUsuario = new ContaCorrente(titularCC, numeroContaCC, saldoCC, limiteChequeEspecial);

        // Testando Conta Corrente do usuário
        System.out.println("\n=== Conta Corrente do Usuário ===");
        contaCorrenteUsuario.depositar(1000.0);
        contaCorrenteUsuario.sacar(2000.0); // Saque dentro do limite do cheque especial

        // Criando conta poupança por scanner (entrada do usuário)
        scanner.nextLine();
        System.out.println("\n=== Criando Conta Poupança ===");
        System.out.print("Digite o nome do titular: ");
        String titularCP = scanner.nextLine();
        System.out.print("Digite o número da conta: ");
        String numeroContaCP = scanner.nextLine();
        System.out.print("Digite o saldo inicial: ");
        double saldoCP = scanner.nextDouble();
        ContaPoupanca contaPoupancaUsuario = new ContaPoupanca(titularCP, numeroContaCP, saldoCP);

        // Testando Conta Poupança do usuário
        System.out.println("\n=== Conta Poupança do Usuário ===");
        contaPoupancaUsuario.depositar(500.0);
        contaPoupancaUsuario.sacar(1000.0); // Saque inválido
        contaPoupancaUsuario.renderRendimento(0.03);

    }
}
