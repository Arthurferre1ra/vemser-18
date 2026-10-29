package task06;

public class IngressoMeia extends Ingresso{
    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }

    public void setDocumentoComprobatorio(String documentoComprobatorio) {
        this.documentoComprobatorio = documentoComprobatorio;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public void setPercentualDesconto(double percentualDesconto) {
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public void exibirResumo() {
        super.exibirResumo();
        System.out.println("Documento comprobatório: " + documentoComprobatorio);
        System.out.println("Desconto: " + percentualDesconto + "%");
    }

    @Override
    public void calcularPrecoFinal() {
        double precoFinal = getPrecoBase() * (1 - percentualDesconto / 100);
        System.out.println("Preço final do ingresso meia: R$ " + precoFinal);
    }
}
