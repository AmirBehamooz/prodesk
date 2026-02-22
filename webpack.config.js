const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (env, argv) => {
    const isProd = argv.mode === "production";

    return {
        entry: "./src/main.tsx",
        output: {
            path: path.resolve(__dirname, "dist"),
            filename: isProd ? "bundle.[contenthash].js" : "bundle.js",
            clean: true
        },
        resolve: {
            extensions: [".ts", ".tsx", ".js"]
        },
        module: {
            rules: [
                {
                    test: /\.tsx?$/,
                    use: "ts-loader",
                    exclude: /node_modules/
                },
                {
                    test: /\.css$/i,
                    use: ["style-loader", "css-loader"]
                }
            ]
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: "./public/index.html"
            })
        ],
        devServer: {
            port: 3000,
            open: true,
            hot: true,
            historyApiFallback: true
        },
        devtool: isProd ? "source-map" : "eval-source-map"
    };
};
