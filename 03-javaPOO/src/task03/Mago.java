package task03;

public class Mago extends Personagem{
    private int mana; // É utilizada no ataque especial do mago, que consome mana para causar dano adicional.

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }

    @Override
    public void receberDano(int dano) {
        if (dano <= 0 || getVida() == 0) {
            return;
        }
        super.receberDano(dano);
        if (getVida() > 0) {
            mana -= 5; // O mago perde mana ao receber dano
            if (mana < 0) {
                mana = 0;
            }
            System.out.println(getNome() + " recebeu " + dano + " de dano e agora tem " + getVida() + " de vida e " + mana + " de mana");
        }
    }

    public void ataqueEspecial(Personagem alvo) {
        if (mana >= 10) {
            int dano = 20 + (getNivel() * 2); // Dano base do ataque especial
            alvo.receberDano(dano);
            mana -= 10; // Consome mana
            System.out.println(getNome() + " lançou um ataque especial em " + alvo.getNome() + " causando " + dano + " de dano");
        } else {
            System.out.println(getNome() + " não tem mana suficiente para realizar o ataque especial");
        }
    }
}
