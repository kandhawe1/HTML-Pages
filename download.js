// Save this script as download.js

var URL = Java.type('java.net.URL');
var FileOutputStream = Java.type('java.io.FileOutputStream');
var BufferedInputStream = Java.type('java.io.BufferedInputStream');

// URL of the file to download
var fileUrl = "https://nsearchives.nseindia.com/content/equities/APPSEC_COLLVAL_09042024.csv";

// File path to save the downloaded file
var outputPath = "APPSEC_COLLVAL_09042024.csv";

// Function to download the file
function downloadFile(fileUrl, outputPath) {
    var url = new URL(fileUrl);
    var connection = url.openConnection();

    // Open connection
    connection.connect();

    // Input stream to read data from the URL
    var inputStream = new BufferedInputStream(connection.getInputStream());

    // Output stream to write data to the file
    var outputStream = new FileOutputStream(outputPath);

    // Buffer to read data in chunks
    var buffer = Java.to(new byte[1024], "byte[]");

    var bytesRead;
    while ((bytesRead = inputStream.read(buffer)) != -1) {
        outputStream.write(buffer, 0, bytesRead);
    }

    // Close streams
    inputStream.close();
    outputStream.close();
}

// Download the file
downloadFile(fileUrl, outputPath);

print("File downloaded successfully.");
