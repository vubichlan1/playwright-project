import test from '@playwright/test';
export class uploadDownload {
    page:any;
    downloadbtn:any;
    uploadinput:any;
    uploadedfile:any;
    constructor(page){
        this.page=page;
        this.downloadbtn=page.locator('#downloadButton');
        this.uploadinput=page.locator('#uploadFile');
        this.uploadedfile=page.locator('#uploadedFilePath');
    }
   async downloadfile(){
    //click button and wait for download to complete
        const [download]=await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadbtn.click()
        ]);
        // Save downloaded file to a specific path C:\\Users\\lan_vu\\Downloads\\
        const downloadsPath = 'C:\\Users\\lan_vu\\Downloads\\';
        await download.saveAs(downloadsPath + download.suggestedFilename());
    }
    async uploadfile(filepath:string){
        await this.uploadedfile.setInputFiles(filepath);
}}