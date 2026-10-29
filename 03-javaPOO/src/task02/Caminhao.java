package task02;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Capacidade de carga (toneladas): " + capacidadeCargaToneladas);
        System.out.println("Quantidade de eixos: " + quantidadeEixos);
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.2 + (capacidadeCargaToneladas * 100) + (quantidadeEixos * 50);
        return imposto;
    }
}
