
import GUI from 'lil-gui'


/**
 * GUI panel
 * @param {{ toggle: () => Promise<void>, state: { isPlaying: boolean } }} audioManager
 * @param {(() => void) | null} [onSoundToggle]
 */
export default function gui(audioManager, onSoundToggle = null){
    const gui = new GUI();
    gui.title("UI")
    
    const soundFolder = gui.addFolder("Sound")
    const soundObj = {
        playSound: async () => {
            await audioManager.toggle()
            onSoundToggle?.()
        }
    }
    
    /*---------------------- tweaks ----------------------*/
    soundFolder.add(soundObj, "playSound").name("Play/stop sound")

    return gui
}
