exports.handler = async (event) => {
    // TODO: Integrate Riot API to generate tournament code
    return {
        statusCode: 200,
        body: JSON.stringify({ message: "Tournament created", code: "MOCK-CODE-123" }),
    };
};
