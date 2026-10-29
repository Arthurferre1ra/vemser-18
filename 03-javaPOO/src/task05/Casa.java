package task05;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public void setTamanhoQuintal(double tamanhoQuintal) {
        this.tamanhoQuintal = tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    public void setPossuiPiscina(boolean possuiPiscina) {
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public void calcularValorTotalLocacao() {
        double valorTotal = getValorBaseAluguel();
        if (possuiPiscina) {
            valorTotal += 500; // Adiciona um valor fixo se a casa possui piscina
        }
        valorTotal += tamanhoQuintal * 2; // Adiciona um valor baseado no tamanho do quintal
        System.out.println("Valor total da locação da casa: R$ " + valorTotal);
    }
}
