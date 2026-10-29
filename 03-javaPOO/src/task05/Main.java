package task05;

import java.util.Scanner;

// Lembrar de utilizar o scanner e criar um vetor de imóveis para armazenar os imóveis cadastrados
public class Main {

   public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Imovel[] imoveis = new Imovel[2];
        int count = 0;
        while (true) {
            System.out.println("Escolha o tipo de imóvel para cadastrar:");
            System.out.println("1. Casa");
            System.out.println("2. Apartamento");
            System.out.println("3. Sair");
            int opcao = scanner.nextInt();
            scanner.nextLine();

            if (opcao == 3) {
                break;
            }

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();
            System.out.print("Área total (m²): ");
            double areaTotal = scanner.nextDouble();
            System.out.print("Valor base do aluguel: ");
            double valorBaseAluguel = scanner.nextDouble();

            if (opcao == 1) { // Casa
                System.out.print("Tamanho do quintal (m²): ");
                double tamanhoQuintal = scanner.nextDouble();
                System.out.print("Possui piscina? (true/false): ");
                boolean possuiPiscina = scanner.nextBoolean();
                imoveis[count++] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
                System.out.println("Casa cadastrada com sucesso!");
                System.out.println("Valor total da locação da casa: R$ " + (valorBaseAluguel + (possuiPiscina ? 500 : 0) + tamanhoQuintal * 2));
                System.out.println("----------------------------------------");

            } else if (opcao == 2) { // Apartamento
                System.out.print("Número do andar: ");
                int numeroAndar = scanner.nextInt();
                System.out.print("Valor do condomínio: ");
                double valorCondominio = scanner.nextDouble();
                imoveis[count++] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
                System.out.println("Apartamento cadastrado com sucesso!");
                System.out.println("Valor total da locação do apartamento: R$ " + (valorBaseAluguel + valorCondominio));
                System.out.println("----------------------------------------");
            }
        }

        // Exibir os imóveis cadastrados e calcular o valor total da locação
        for (int i = 0; i < count; i++) {
            System.out.println("Imóvel " + (i + 1) + ":");
            imoveis[i].calcularValorTotalLocacao();
        }

        scanner.close();
    }
}
