/**
 * DateVerse HTML5 Canvas Digital Card Exporter Interface Module
 * Renders the responsive glass pass element into a high-fidelity downloadable image asset.
 */

document.addEventListener('DOMContentLoaded', () => {
    const downloadActionTriggerBtn = document.getElementById('download-card-btn');
    const captureTargetElementNode = document.getElementById('invitation-card-capture-target');

    if (downloadActionTriggerBtn && captureTargetElementNode) {
        downloadActionTriggerBtn.addEventListener('click', () => {
            playSoundEffect('sound-click');
            
            // Show processing alert layout status updates using native system dialog or hints
            downloadActionTriggerBtn.disabled = true;
            const originalButtonContent = downloadActionTriggerBtn.innerHTML;
            downloadActionTriggerBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Minting Digital Pass Asset...`;

            // Execute html2canvas rendering configurations specs mapping pipelines
            html2canvas(captureTargetElementNode, {
                backgroundColor: null, // Keeps background transparent to retain soft mesh visual aspects
                useCORS: true,
                scale: 2, // Double rendering scale for crisp print-ready high-density displays resolution
                logging: false,
                allowTaint: true
            }).then(generatedCanvasNode => {
                // Compile pipeline elements conversion blocks binary outputs data mappings formats
                const secureDataUrlStream = generatedCanvasNode.toDataURL("image/png");
                
                // Form dynamic down link execution anchors operations triggers
                const virtualAnchorElement = document.createElement('a');
                virtualAnchorElement.download = `DateVerse-Invitation-Pass.png`;
                virtualAnchorElement.href = secureDataUrlStream;
                
                document.body.appendChild(virtualAnchorElement);
                virtualAnchorElement.click();
                document.body.removeChild(virtualAnchorElement);

                // Recover UI Interactive control configurations parameters defaults indicators
                downloadActionTriggerBtn.innerHTML = originalButtonContent;
                downloadActionTriggerBtn.disabled = false;
            }).catch(errorLog => {
                console.error("Rendering Card pipeline export error breakdown context: ", errorLog);
                downloadActionTriggerBtn.innerHTML = originalButtonContent;
                downloadActionTriggerBtn.disabled = false;
                alert("Could not extract Pass Image asset context automatically. Please take a manual screenshot! 📸");
            });
        });
    }
});