package task06;

// Uma plataforma de eventos gerencia a venda de ingressos variados -> Com ArrayList
public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public void setNomeEvento(String nomeEvento) {
        this.nomeEvento = nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void setPrecoBase(double precoBase) {
        this.precoBase = precoBase;
    }

    public void calcularPrecoFinal() {
        System.out.println("Preço final do ingresso: R$ " + precoBase);
    }

    public void exibirResumo() {
        System.out.println("Evento: " + nomeEvento);
        System.out.println("Preço base: R$ " + precoBase);
    }
}
