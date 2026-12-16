import { network } from "hardhat";
// const {viem, networkName } = await network.create();
//const client = await viem.getPublicClient();

async function main() {
  let { viem, networkName } = await network.create();
  const client = await viem.getPublicClient();

  return { client, viem, networkName };
}

async function test(data: any) {
  const helloWorld = await data.viem.deployContract("HelloWorld");
  console.log(`solidity shouts`, await helloWorld.read.hello());
}

//@ts-ignore
async function deployment(data: any) {
  await test(data);
}

main().then(deployment);
