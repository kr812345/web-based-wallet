export const get_wallet_details = (address) => {
  let data = {};
  const url = "https://eth-mainnet.g.alchemy.com/v2/xusBdRPeJZ3MYcAkNynJR";
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  const body = JSON.stringify({
    id: 1,
    jsonrpc: "2.0",
    method: "alchemy_getTokenBalances",
    params: [`${address}`, "erc20"],
  });

  fetch(url, {
    method: "POST",
    headers: headers,
    body: body,
  })
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Error:", error));

  return {
    address: data?.result?.address,
    tokenBalances: data?.result?.tokenBalances,
  };
};
