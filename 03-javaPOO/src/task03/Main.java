package task03;

public class Main {
    public static void main(String[] args) {
        Mago mago = new Mago("Gandalf", 100, 5, 50);
        Arqueiro arqueiro = new Arqueiro("Legolas", 80, 4, true);

        System.out.println("Status inicial:");
        System.out.println(mago.getNome() + " - Vida: " + mago.getVida() + ", Mana: " + mago.getMana());
        System.out.println(arqueiro.getNome() + " - Vida: " + arqueiro.getVida() + ", Acerto Crítico: " + arqueiro.isAcertoCritico());

        System.out.println("\nBatalha:");
        mago.ataqueEspecial(arqueiro);
        arqueiro.ataqueEspecial(mago);

        System.out.println("\nStatus final:");
        System.out.println(mago.getNome() + " - Vida: " + mago.getVida() + ", Mana: " + mago.getMana());
        System.out.println(arqueiro.getNome() + " - Vida: " + arqueiro.getVida() + ", Acerto Crítico: " + arqueiro.isAcertoCritico());

        Guerreiro guerreiro = new Guerreiro("Aragorn", 120, 6, 15);
        System.out.println("\nStatus do Guerreiro:");
        System.out.println(guerreiro.getNome() + " - Vida: " + guerreiro.getVida() + ", Armadura: " + guerreiro.getArmadura());

    }
}
