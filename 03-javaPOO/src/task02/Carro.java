package task02;

public class Carro extends Veiculo{
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Quantidade de portas: " + quantidadePortas);
        System.out.println("Tem ar-condicionado: " + (temArCondicionado ? "sim" : "não"));
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.15;
        if (isTemArCondicionado()) {
            imposto += 500.0;
        }
        return imposto;
    }
}
