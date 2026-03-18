define(["postmonger", "jquery"], function (Postmonger, $) {
  "use strict";

  var connection = new Postmonger.Session();
  var payload = {};
  var steps = [
    { label: "Config", key: "step1" },
    { label: "Review", key: "step2" },
    { label: "Summary", key: "step3" }
  ];
  var currentStep = steps[0].key;

  $(window).ready(onRender);

  connection.on("initActivity", initialize);
  connection.on("requestedTokens", onGetTokens);
  connection.on("requestedEndpoints", onGetEndpoints);

  connection.on("clickedNext", onClickedNext);
  connection.on("clickedBack", onClickedBack);
  connection.on("gotoStep", onGotoStep);

  function onRender() {
    connection.trigger("ready");
    connection.trigger("requestTokens");
    connection.trigger("requestEndpoints");

    $("#saveBtn").click(function () { save(); });
    $("#publishBtn").click(function () { connection.trigger('publish'); });
    $("#validateBtn").click(function () { connection.trigger('validate'); });
  }

  function initialize(data) {
    if (data) {
      payload = data;
    }

    var hasInArguments = Boolean(
      payload["arguments"] &&
      payload["arguments"].execute &&
      payload["arguments"].execute.inArguments &&
      payload["arguments"].execute.inArguments.length > 0
    );

    var inArguments = hasInArguments ? payload["arguments"].execute.inArguments : [];
    var values = {};

    $.each(inArguments, function (index, inArg) {
      $.each(inArg, function (key, val) {
        values[key] = val;
      });
    });

    $("#title").val(values.title || "");
    $("#dashboard").val(values.dashboard || "");
    $("#ctaLabel").val(values.ctaLabel || "");
    $("#ctaLink").val(values.ctaLink || "");
    $("#deFields").val(values.deField || "");

    if (!values || Object.keys(values).length === 0) {
      connection.trigger("updateButton", { button: "next", enabled: false });
    } else {
      connection.trigger("updateButton", { button: "next", enabled: true });
      showStep(null, 3);
    }
  }

  function onGetTokens(tokens) {
    // tokens = { token: <legacy token>, fuel2token: <fuel api token> }
  }

  function onGetEndpoints(endpoints) {
    // endpoints.restHost etc.
  }

  function onClickedNext() {
    if (currentStep === 'step3') {
      save();
    } else {
      connection.trigger('nextStep');
    }
  }

  function onClickedBack() {
    connection.trigger('prevStep');
  }

  function onGotoStep(step) {
    showStep(step);
    connection.trigger('ready');
  }

  function showStep(step, stepIndex) {
    if (stepIndex && !step) {
      step = steps[stepIndex - 1];
    }

    currentStep = step ? step.key : stepIndex ? steps[stepIndex - 1].key : currentStep;

    $('.step').hide();
    switch (currentStep) {
      case 'step1':
        $('#step1').show();
        connection.trigger('updateButton', { button: 'next', enabled: false });
        connection.trigger('updateButton', { button: 'back', visible: false });
        break;
      case 'step2':
        $('#step2').show();
        connection.trigger('updateButton', { button: 'back', visible: true });
        connection.trigger('updateButton', { button: 'next', text: 'next', visible: true });
        break;
      case 'step3':
        $('#step3').show();
        connection.trigger('updateButton', { button: 'back', visible: true });
        connection.trigger('updateButton', { button: 'next', text: 'done', visible: true });
        break;
    }
  }

  function save() {
    var name = $('#title').val() || 'Custom Activity Example';

    payload.name = name;

    var inArgs = {
      title: $('#title').val(),
      dashboard: $('#dashboard').val(),
      ctaLabel: $('#ctaLabel').val(),
      ctaLink: $('#ctaLink').val(),
      deField: $('#deFields').val()
    };

    payload['arguments'] = payload['arguments'] || {};
    payload['arguments'].execute = payload['arguments'].execute || {};
    payload['arguments'].execute.inArguments = [inArgs];

    payload['metaData'] = payload['metaData'] || {};
    payload['metaData'].isConfigured = true;

    connection.trigger('updateActivity', payload);
  }

});
