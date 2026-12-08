(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var eventKey = params.get("event");
  var eventData = window.eventCertificateData;
  var hero = document.querySelector("#event-hero");
  var instructions = document.querySelector("#certificate-instructions");
  var lookup = document.querySelector("#certificate-lookup");
  var unavailable = document.querySelector("#event-unavailable");

  if (!eventKey || !eventData || !Object.prototype.hasOwnProperty.call(eventData, eventKey)) {
    unavailable.hidden = false;
    return;
  }

  var event = eventData[eventKey];
  if (!event || !Array.isArray(event.records) || !event.records.length) {
    unavailable.hidden = false;
    return;
  }

  var title = document.querySelector("#event-title");
  var date = document.querySelector("#event-date");
  var description = document.querySelector("#event-description");
  var templateImage = document.querySelector("#event-template-image");
  var instructionScroll = document.querySelector("#instruction-scroll");
  var instructionScrollStatus = document.querySelector("#instruction-scroll-status");
  var instructionAcknowledgment = document.querySelector("#instruction-acknowledged");
  var continueButton = document.querySelector("#continue-to-lookup");
  var form = document.querySelector("#event-certificate-form");
  var nameInput = document.querySelector("#participant-name");
  var studentIdInput = document.querySelector("#student-id");
  var findButton = document.querySelector("#find-certificate");
  var lookupError = document.querySelector("#lookup-error");
  var result = document.querySelector("#certificate-result");
  var resultName = document.querySelector("#certificate-result-name");
  var previewCanvas = document.querySelector("#certificate-preview");
  var downloadButton = document.querySelector("#download-certificate");
  var matchedRecord = null;
  var templateReady = false;
  var instructionsRead = false;

  document.title = event.title + " Certificate | SQAT";
  title.textContent = event.title;
  date.textContent = event.date;
  description.textContent = "Verify your registration to preview and download your official " + event.title + " certificate.";
  templateImage.alt = "Certificate design for " + event.title;
  hero.hidden = false;
  instructions.hidden = false;

  function updateInstructionReadState() {
    if (instructionsRead) {
      return;
    }
    if (instructionScroll.scrollTop + instructionScroll.clientHeight >= instructionScroll.scrollHeight - 2) {
      instructionsRead = true;
      instructionAcknowledgment.disabled = false;
      instructionScrollStatus.textContent = "You have reached the end. Confirm below to continue.";
    }
  }

  instructionScroll.addEventListener("scroll", updateInstructionReadState);
  window.addEventListener("resize", updateInstructionReadState);
  window.requestAnimationFrame(updateInstructionReadState);

  instructionAcknowledgment.addEventListener("change", function () {
    continueButton.disabled = !instructionsRead || !instructionAcknowledgment.checked;
  });

  continueButton.addEventListener("click", function () {
    if (!instructionsRead || !instructionAcknowledgment.checked) {
      return;
    }
    lookup.hidden = false;
    lookup.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.focus({ preventScroll: true });
  });

  function showLookupError(message) {
    lookupError.textContent = message;
    lookupError.hidden = false;
  }

  function clearPreviousResult() {
    lookupError.hidden = true;
    lookupError.textContent = "";
    result.hidden = true;
    downloadButton.disabled = true;
    matchedRecord = null;
  }

  function normalizeName(value) {
    return value.trim().replace(/\s+/g, " ").toLocaleLowerCase();
  }

  function normalizeStudentId(value) {
    return value.trim().toLocaleLowerCase();
  }

  function drawCertificate(canvas, participantName, maxWidth) {
    var scale = Math.min(1, maxWidth / templateImage.naturalWidth);
    var width = Math.round(templateImage.naturalWidth * scale);
    var height = Math.round(templateImage.naturalHeight * scale);
    var context = canvas.getContext("2d");

    canvas.width = width;
    canvas.height = height;
    context.drawImage(templateImage, 0, 0, width, height);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = event.nameColor;
    var fontSize = Math.round(height * 0.066);
    context.font = "700 " + fontSize + 'px "DM Sans", Arial, sans-serif';
    while (context.measureText(participantName).width > width * event.maxNameWidth && fontSize > 24) {
      fontSize -= 2;
      context.font = "700 " + fontSize + 'px "DM Sans", Arial, sans-serif';
    }
    context.fillText(
      participantName,
      width / 2,
      height * event.nameCenterY,
      width * event.maxNameWidth
    );
  }

  function handleTemplateLoad() {
    if (!templateImage.naturalWidth || !templateImage.naturalHeight) {
      showLookupError("The certificate design could not be loaded. Please reload the page or contact SQAT.");
      return;
    }
    templateReady = true;
    findButton.disabled = false;
  }

  templateImage.addEventListener("load", handleTemplateLoad);
  templateImage.addEventListener("error", function () {
    showLookupError("The certificate design could not be loaded. Please reload the page or contact SQAT.");
  });
  templateImage.src = event.template;
  if (templateImage.complete) {
    handleTemplateLoad();
  }

  form.addEventListener("input", clearPreviousResult);
  form.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    clearPreviousResult();

    var enteredName = normalizeName(nameInput.value);
    var enteredStudentId = normalizeStudentId(studentIdInput.value);
    if (!enteredName || !enteredStudentId) {
      showLookupError("Enter both your full registered name and your student ID.");
      return;
    }
    if (!templateReady) {
      showLookupError("The certificate design is still loading. Please wait a moment and try again.");
      return;
    }

    var record = event.records.find(function (entry) {
      return normalizeName(entry.name) === enteredName &&
        normalizeStudentId(entry.studentId) === enteredStudentId;
    });
    if (!record) {
      showLookupError("The name and student ID combination did not match our registration record. Check both details and try again.");
      return;
    }

    try {
      matchedRecord = record;
      drawCertificate(previewCanvas, record.name, 2800);
      resultName.textContent = record.name;
      result.hidden = false;
      downloadButton.disabled = false;
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (error) {
      console.error("Certificate preview failed.", error);
      matchedRecord = null;
      showLookupError("The certificate preview could not be created. Please try again or contact SQAT.");
    }
  });

  downloadButton.addEventListener("click", function () {
    if (!matchedRecord) {
      showLookupError("Verify your name and student ID before downloading a certificate.");
      return;
    }
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showLookupError("The PDF service is unavailable. Check your internet connection and try again.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "Preparing PDF...";
    var exportCanvas = document.createElement("canvas");
    var pdfUrl;
    try {
      drawCertificate(exportCanvas, matchedRecord.name, 3000);
      var pdf = new window.jspdf.jsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
        compress: true
      });
      var pageWidth = pdf.internal.pageSize.getWidth();
      var pageHeight = pdf.internal.pageSize.getHeight();
      var imageData = exportCanvas.toDataURL("image/jpeg", 0.96);
      pdf.addImage(imageData, "JPEG", 0, 0, pageWidth, pageHeight, undefined, "FAST");

      var safeName = matchedRecord.name
        .normalize("NFKC")
        .replace(/[^\p{L}\p{N}]+/gu, "_")
        .replace(/^_+|_+$/g, "");
      pdfUrl = URL.createObjectURL(pdf.output("blob"));
      var downloadLink = document.createElement("a");
      downloadLink.href = pdfUrl;
      downloadLink.download = (safeName || "participant") + "_" + eventKey + "_certificate.pdf";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(function () {
        URL.revokeObjectURL(pdfUrl);
      }, 2000);
    } catch (error) {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
      console.error("Certificate PDF export failed.", error);
      showLookupError("The PDF could not be downloaded. Please try again or contact SQAT.");
    } finally {
      exportCanvas.width = 0;
      exportCanvas.height = 0;
      downloadButton.disabled = false;
      downloadButton.textContent = "Download PDF";
    }
  });
})();
