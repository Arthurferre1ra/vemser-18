package task06;

import java.util.ArrayList;
import java.util.Scanner;
//
public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        System.out.print("Digite o número de ingressos a serem adicionados: ");
        int numeroIngressos = scanner.nextInt();
        scanner.nextLine();

        for (int i = 0; i < numeroIngressos; i++) {
            Ingresso ingresso = null;

            while (ingresso == null) {
                System.out.print("Digite o tipo de ingresso (normal, vip, meia): ");
                String tipoIngresso = scanner.nextLine().trim().toLowerCase();

                switch (tipoIngresso) {
                    case "normal":
                        System.out.print("Digite o nome do evento: ");
                        String nomeEventoNormal = scanner.nextLine();

                        System.out.print("Digite o preço base: ");
                        double precoBaseNormal = scanner.nextDouble();
                        scanner.nextLine();

                        ingresso = new Ingresso(nomeEventoNormal, precoBaseNormal);
                        break;

                    case "vip":
                        System.out.print("Digite o nome do evento: ");
                        String nomeEventoVIP = scanner.nextLine();

                        System.out.print("Digite o preço base: ");
                        double precoBaseVIP = scanner.nextDouble();

                        System.out.print("Digite o valor do camarote: ");
                        double valorCamarote = scanner.nextDouble();

                        System.out.print("Tem open bar? (true/false): ");
                        boolean temOpenBar = scanner.nextBoolean();
                        scanner.nextLine();

                        ingresso = new IngressoVIP(
                                nomeEventoVIP,
                                precoBaseVIP,
                                valorCamarote,
                                temOpenBar
                        );
                        break;

                    case "meia":
                        System.out.print("Digite o nome do evento: ");
                        String nomeEventoMeia = scanner.nextLine();

                        System.out.print("Digite o preço base: ");
                        double precoBaseMeia = scanner.nextDouble();
                        scanner.nextLine();

                        System.out.print("Digite o documento comprobatório: ");
                        String documentoComprobatorio = scanner.nextLine();

                        System.out.print("Digite o percentual de desconto: ");
                        double percentualDesconto = scanner.nextDouble();
                        scanner.nextLine();

                        ingresso = new IngressoMeia(
                                nomeEventoMeia,
                                precoBaseMeia,
                                documentoComprobatorio,
                                percentualDesconto
                        );
                        break;

                    default:
                        System.out.println("Tipo de ingresso inválido. Tente novamente.");
                }
            }

            ingressos.add(ingresso);
        }

        System.out.println("\nIngressos cadastrados:");

        for (Ingresso ingresso : ingressos) {
            ingresso.exibirResumo();
            ingresso.calcularPrecoFinal();
            System.out.println();
        }

        scanner.close();
    }
}