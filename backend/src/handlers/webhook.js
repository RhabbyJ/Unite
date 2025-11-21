exports.handler = async (event) => {
    // TODO: Verify Riot signature and process match results
    const body = JSON.parse(event.body);
    console.log("Received webhook:", body);

    return {
        statusCode: 200,
        body: JSON.stringify({ received: true }),
    };
};
