package task03;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        setVida(vida);
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
        // Garantir que a vida não seja negativa
        if (this.vida < 0) {
            this.vida = 0;
        }
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public void atacar(Personagem alvo) {
        int dano = 10 + (nivel * 2); // Dano base do ataque
        System.out.println(nome + " atacou " + alvo.getNome() + " causando " + dano + " de dano");
        alvo.receberDano(dano);
    }

    public void receberDano(int dano) {
        if (dano <= 0 || vida == 0) {
            return;
        }

        setVida(vida - dano);
        if (vida == 0) {
            System.out.println(getNome() + " foi derrotado!");
        }
    }
}
