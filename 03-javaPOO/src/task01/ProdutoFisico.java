package task01;

//Task-01 - POO
public class ProdutoFisico extends Produto{

    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    public void setTaxaFrete(double taxaFrete) {
        this.taxaFrete = taxaFrete;
    }

    @Override
    public void calcularPrecoFinal() {
        double precoFinal = getPrecoBase() + (peso * taxaFrete);
        System.out.println("Preço final do produto físico " + getNome() + ": R$ " + precoFinal);
    }
}
