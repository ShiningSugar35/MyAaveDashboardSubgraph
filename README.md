# Aave V3 Sepolia 存款事件索引器 (Aave V3 Sepolia Deposit Indexer)

这是一个为 Aave V3 协议构建的自定义子图 (Subgraph)，专注于索引 Sepolia 测试网上的用户存款 (`Supply`) 事件，并提供一个干净、高效的 GraphQL API 用于前端数据查询。

该项目是作为我 Web3 全栈学习计划的一部分，通过重构 Aave 官方子图仓库，简化并定制化而来，旨在掌握 The Graph 数据索引的核心流程。

---

## 🚀 在线子图查询端点 (Live Subgraph Playground)

您可以通过以下链接，在 The Graph Studio 的 Playground 页面中实时查询该子图索引的数据：

**[点击这里访问 GraphQL Playground](https://thegraph.com/studio/subgraph/aave-v-3-sepolia-dashboard)**

---

## ✨ 功能与数据模型

- **协议:** Aave V3
- **网络:** Sepolia Testnet
- **索引事件:** `Supply(address, address, address, uint256, uint16)`

### 数据模型 (`schema.graphql`)

本子图将链上数据构建为以下两种实体 (Entities)：

1.  **`User`**: 代表与协议交互过的独立用户。
2.  **`Deposit`**: 代表一笔独立的用户存款事件。

```graphql
type User @entity(immutable: true) {
  "用户地址"
  id: Bytes!
}

type Deposit @entity(immutable: true) {
  "交易哈希 + 日志索引"
  id: Bytes!
  "存款的用户"
  user: User!
  "存款的数量 (wei 单位)"
  amount: BigInt!
  "存款发生的时间戳"
  timestamp: BigInt!
}
````

-----

## 🛠️ 技术栈

  - **索引协议:** The Graph
  - **智能合约语言:** Solidity (Aave V3 Contracts)
  - **映射脚本语言:** AssemblyScript
  - **部署环境:** The Graph Studio / 本地 Graph Node

-----

## 🔧 本地开发与运行

1.  **克隆仓库:**
    ```bash
    git clone [https://github.com/ShiningSugar35/MyAaveDashboardSubgraph.git](https://github.com/ShiningSugar35/MyAaveDashboardSubgraph.git)
    ```
2.  **进入目录并安装依赖:**
    ```bash
    cd MyAaveDashboardSubgraph
    npm install
    ```
3.  **生成类型并构建:**
    ```bash
    graph codegen
    graph build
    ```
4.  **部署到本地节点:**
    ```bash
    # 需先运行本地 Graph Node
    graph create my-aave-subgraph --node http://localhost:8020
    graph deploy my-aave-subgraph --node http://localhost:8020/ --ipfs http://localhost:5001
    ```

-----

## 📄 许可证

本项目采用 MIT 许可证。
