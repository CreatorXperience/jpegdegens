import { expect } from "chai";
import { before, describe, it } from "node:test";

import { network } from "hardhat";

describe("Hello world", () => {
  let ethers: Promise<NetworkConnection<"generic">>;

  before(async function () {
    ({ ethers } = await network.create());
  });

  it("prints hello world", async function () {
    const helloWorld = await ethers.deployContract("HelloWorld");
    expect(await helloWorld.hello()).to.equal("Hello world");
  });
});
