---
id: testingbot
title: TestingBot
sidebar_position: 6
---
# Running Serenity BDD tests on TestingBot

[TestingBot](https://testingbot.com) is a cloud Selenium grid with real desktop browsers on Windows, macOS and Linux, and real iOS and Android devices. Serenity BDD runs tests on TestingBot through the standard `remote` driver, so no extra plugin is needed.

## Specifying your TestingBot credentials

You need a [TestingBot account](https://testingbot.com/users/sign_up). Your key and secret are on the [account page](https://testingbot.com/members/user/edit). Define them as environment variables, so they stay out of your source code:

* `TESTINGBOT_KEY` - your TestingBot key
* `TESTINGBOT_SECRET` - your TestingBot secret

## Configuring the remote driver

Point the `remote` driver at the TestingBot grid and put the TestingBot-specific options in a `"tb:options"` section of the capabilities in your `serenity.conf` file:

```hocon
webdriver {
  driver = remote
  remote.url = "https://hub.testingbot.com/wd/hub"
  capabilities {
    browserName = "chrome"
    browserVersion = "latest"
    platformName = "WIN11"
    #
    # Any TestingBot-specific options go in the 'tb:options' section
    #
    "tb:options" {
      key = ${TESTINGBOT_KEY}
      secret = ${TESTINGBOT_SECRET}
      name = "My Serenity test"
      build = "My build"
    }
  }
}
```

The `name` and `build` options group your tests in the TestingBot dashboard, where each test has a video, screenshots and logs. Other options, such as `screen-resolution` or `timeZone`, are listed in the [TestingBot capabilities documentation](https://testingbot.com/support/web-automate/selenium/test-options).

## Reporting the test result

TestingBot can't tell on its own whether your test passed. To mark the result in the TestingBot dashboard, run the `tb:test-result` command through the JavaScript executor at the end of the test:

```java
((JavascriptExecutor) driver).executeScript("tb:test-result=passed");
```

## Testing websites on your local machine

To test a website that runs on your own machine or inside a private network, start the [TestingBot Tunnel](https://testingbot.com/support/tunnel) before running your tests.
