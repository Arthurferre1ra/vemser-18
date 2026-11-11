package task03;

public class Arqueiro extends Personagem{

    private boolean acertoCritico; // Indica se o arqueiro tem chance de causar dano crítico em seus ataques.

    public Arqueiro(String nome, int vida, int nivel, boolean acertoCritico) {
        super(nome, vida, nivel);
        this.acertoCritico = acertoCritico;
    }

    public boolean isAcertoCritico() {
        return acertoCritico;
    }

    public void setAcertoCritico(boolean acertoCritico) {
        this.acertoCritico = acertoCritico;
    }

    public void atacar(Personagem alvo) {
        int dano = 10 + (getNivel() * 2); // Dano base do ataque
        if (acertoCritico) {
            dano *= 2; // Dano crítico
            System.out.println(getNome() + " realizou um ataque crítico em " + alvo.getNome() + " causando " + dano + " de dano");
        } else {
            System.out.println(getNome() + " atacou " + alvo.getNome() + " causando " + dano + " de dano");
        }
        alvo.receberDano(dano);
    }

    @Override
    public void receberDano(int dano) {
        if (dano <= 0 || getVida() == 0) {
            return;
        }
        super.receberDano(dano);
        if (getVida() > 0) {
            System.out.println(getNome() + " recebeu " + dano + " de dano e agora tem " + getVida() + " de vida");
        }
    }

    public void ataqueEspecial(Personagem alvo) {
        int dano = 15 + (getNivel() * 2);
        if (acertoCritico) {
            dano *= 2;
            System.out.println(getNome() + " realizou um ataque crítico em " + alvo.getNome() + " causando " + dano + " de dano");
        } else {
            System.out.println(getNome() + " realizou um ataque especial em " + alvo.getNome() + " causando " + dano + " de dano");
        }
        alvo.receberDano(dano);
    }
}
