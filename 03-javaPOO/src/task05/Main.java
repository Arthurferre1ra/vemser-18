package task05;

import java.util.Scanner;

// Lembrar de utilizar o scanner e criar um vetor de imóveis para armazenar os imóveis cadastrados
public class Main {

   public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Imovel[] imoveis = new Imovel[2];
        int count = 0;
        while (count < imoveis.length) {
            System.out.println("Escolha o tipo de imóvel para cadastrar:");
            System.out.println("1. Casa");
            System.out.println("2. Apartamento");
            System.out.println("3. Sair");
            int opcao = scanner.nextInt();
            scanner.nextLine();

            if (opcao == 3) {
                break;
            }

            if (opcao != 1 && opcao != 2) {
                System.out.println("Opção inválida.");
                continue;
            }

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();
            System.out.print("Área total (m²): ");
            double areaTotal = scanner.nextDouble();
            System.out.print("Valor base do aluguel: ");
            double valorBaseAluguel = scanner.nextDouble();

            switch (opcao) {
                case 1: // Casa
                    System.out.print("Tamanho do quintal (m²): ");
                    double tamanhoQuintal = scanner.nextDouble();
                    System.out.print("Possui piscina? (true/false): ");
                    boolean possuiPiscina = scanner.nextBoolean();
                    imoveis[count++] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
                    System.out.println("Casa cadastrada com sucesso!");
                    System.out.println("----------------------------------------");
                    break;
                case 2: // Apartamento
                    System.out.print("Número do andar: ");
                    int numeroAndar = scanner.nextInt();
                    System.out.print("Valor do condomínio: ");
                    double valorCondominio = scanner.nextDouble();
                    imoveis[count++] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
                    System.out.println("Apartamento cadastrado com sucesso!");
                    System.out.println("----------------------------------------");
                    break;
                default:
                    System.out.println("Opção inválida.");
            }
        }

        if (count == imoveis.length) {
            System.out.println("Limite de imóveis cadastrados atingido.");
        }

        for (int i = 0; i < count; i++) {
            System.out.println("Imóvel " + (i + 1) + ":");
            imoveis[i].calcularValorTotalLocacao();
        }

        scanner.close();
    }
}
