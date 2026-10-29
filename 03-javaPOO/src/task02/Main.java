package task02;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Veiculo[] veiculos = new Veiculo[2];

        for (int i = 0; i < veiculos.length; i++) {
            System.out.println("Digite o tipo de veículo (carro/caminhao):");
            String tipoVeiculo = scanner.nextLine().trim().toLowerCase();
            boolean tipoValido;

            switch (tipoVeiculo) {
                case "carro":
                case "caminhao":
                    tipoValido = true;
                    break;
                default:
                    tipoValido = false;
            }

            if (!tipoValido) {
                System.out.println("Tipo de veículo inválido. Tente novamente.");
                i--;
                continue;
            }

            System.out.println("Digite a marca do veículo:");
            String marca = scanner.nextLine();

            System.out.println("Digite o modelo do veículo:");
            String modelo = scanner.nextLine();

            System.out.println("Digite o ano de fabricação do veículo:");
            int anoFabricacao = scanner.nextInt();

            System.out.println("Digite o preço base do veículo:");
            double precoBase = scanner.nextDouble();
            scanner.nextLine(); // Limpar o buffer do scanner

            switch (tipoVeiculo) {
                case "carro":
                    System.out.println("Digite a quantidade de portas do carro:");
                    int quantidadePortas = scanner.nextInt();

                    System.out.println("O carro tem ar-condicionado? (true/false):");
                    boolean temArCondicionado = scanner.nextBoolean();
                    scanner.nextLine();

                    veiculos[i] = new Carro(
                            marca,
                            modelo,
                            anoFabricacao,
                            precoBase,
                            quantidadePortas,
                            temArCondicionado
                    );
                    break;
                case "caminhao":
                    System.out.println("Digite a capacidade de carga em toneladas do caminhão:");
                    double capacidadeCargaToneladas = scanner.nextDouble();

                    System.out.println("Digite a quantidade de eixos do caminhão:");
                    int quantidadeEixos = scanner.nextInt();
                    scanner.nextLine();

                    veiculos[i] = new Caminhao(
                            marca,
                            modelo,
                            anoFabricacao,
                            precoBase,
                            capacidadeCargaToneladas,
                            quantidadeEixos
                    );
                    break;
                default:
                    System.out.println("Tipo de veículo inválido. Tente novamente.");
                    i--;
                    break;
            }
        }

        for (Veiculo veiculo : veiculos) {
            System.out.println("\nResumo do veículo:");
            veiculo.exibirInformacoes();
            System.out.println("Imposto a ser pago: " + veiculo.calcularImposto());
        }

        scanner.close();
    }
}
