package task01;

// Classe principal para testar todas as classes de produto
public class Main {
    public static void main(String[] args) {
        // Criando um produto físico
        ProdutoFisico produtoFisico = new ProdutoFisico("Camiseta", 50.0, 0.5, 10.0);
        System.out.println("Produto Físico: " + produtoFisico.getNome());
        System.out.println("Preço Base: " + produtoFisico.getPrecoBase());
        System.out.println("Peso: " + produtoFisico.getPeso() + " kg");
        System.out.println("Preço Final: " + produtoFisico.calcularPrecoFinal());
        System.out.println("================================");

        // Criando um produto digital
        ProdutoDigital produtoDigital = new ProdutoDigital("E-book", 30.0, 5.0);
        System.out.println("Produto Digital: " + produtoDigital.getNome());
        System.out.println("Preço Base: " + produtoDigital.getPrecoBase());
        System.out.println("Tamanho do Arquivo: " + produtoDigital.getTamanhoArquivoMB() + " MB");
        System.out.println("Preço Final: " + produtoDigital.calcularPrecoFinal());
        System.out.println("================================");

        // Criando um produto promocional
        ProdutoPromocional produtoPromocional = new ProdutoPromocional("Caneca", 20.0, 10.0);
        System.out.println("Produto Promocional: " + produtoPromocional.getNome());
        System.out.println("Preço Base: " + produtoPromocional.getPrecoBase());
        System.out.println("Desconto: " + produtoPromocional.getDesconto() + "%");
        System.out.println("Preço Final: " + produtoPromocional.calcularPrecoFinal());
        System.out.println("================================");
    }
}
