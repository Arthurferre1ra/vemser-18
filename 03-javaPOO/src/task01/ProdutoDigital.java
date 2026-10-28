package task01;

//Task-01 - POO
public class ProdutoDigital extends Produto{
    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public void calcularPrecoFinal() {
        double precoFinal = getPrecoBase() + (tamanhoArquivoMB * 0.1); // Exemplo de cálculo
        System.out.println("Preço final do produto digital " + getNome() + ": R$ " + precoFinal);
    }
}
