document.addEventListener('DOMContentLoaded', () => {
    const exportBtn = document.getElementById('export-btn');
    const exportContainer = document.getElementById('export-container');

    exportBtn.addEventListener('click', async () => {
        try {
            exportBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Exporting...';
            exportBtn.style.opacity = '0.8';
            exportBtn.disabled = true;

            await new Promise(r => setTimeout(r, 100));

            // html2canvas ile render alıyoruz (Gölge kayması sorununu çözer)
            const canvas = await html2canvas(exportContainer, { 
                scale: 2, 
                backgroundColor: null,
                useCORS: true
            });
            const dataUrl = canvas.toDataURL("image/png");

            const link = document.createElement('a');
            link.download = 'codecanvas-snippet.png';
            link.href = dataUrl;
            link.click();

            window.showToast('Image exported successfully! 🎉');
        } catch (error) {
            console.error('Export failed:', error);
            window.showToast('Failed to export image.');
        } finally {
            exportBtn.innerHTML = '<i class="ph ph-download-simple"></i> Export Image';
            exportBtn.style.opacity = '1';
            exportBtn.disabled = false;
        }
    });
});
