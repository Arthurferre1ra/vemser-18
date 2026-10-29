package task03;

public class Guerreiro extends Personagem{
    private int armadura; // absirve parte do dano recebido

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    public void setArmadura(int armadura) {
        this.armadura = armadura;
    }

    @Override
    public void receberDano(int dano) {
        if (dano <= 0) {
            return;
        }
        int danoReduzido = dano - armadura;
        if (danoReduzido < 0) {
            danoReduzido = 0;
        }
        super.receberDano(danoReduzido);
    }
}
