package task01;

public class ProdutoPromocional extends Produto{
    private double desconto;

    public ProdutoPromocional(String nome, double precoBase, double desconto) {
        super(nome, precoBase);
        this.desconto = desconto;
    }

    public double getDesconto() {
        return desconto;
    }

    public void setDesconto(double desconto) {
        this.desconto = desconto;
    }

    @Override
    public void calcularPrecoFinal() {
        double precoFinal = getPrecoBase() - (getPrecoBase() * desconto);
        System.out.println("Preço final do produto promocional " + getNome() + ": R$ " + precoFinal);
    }
}
