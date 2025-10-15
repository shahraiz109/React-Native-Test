# AI Usage Report

## React Native E-Commerce App Development

---



### Tools Utilized:


1. **GitHub Copilot** (if used)
   - **Purpose**: Code completion and suggestions
   - **Usage frequency**: During component development

1. **ChatGPT** (if used)
   - **Purpose**: Planning, debugging, and learning React Native best practices
   - **Why chosen**: Excellent for explaining concepts and providing architectural guidance
   - **Usage frequency**: For specific problem-solving scenarios

---

## 2. Prompts and Outputs (10 marks)

### Prompt 1: Initial Project Setup

**Prompt:**
```
Create expo react native project with TypeScript support. 
Set up a professional folder structure for an e-commerce app with:
- Components folder
- Screens folder
- Services for API calls
- Navigation setup
- Type definitions
```

**AI Output:**
- Generated complete folder structure: `src/components`, `src/screens`, `src/services`, `src/types`, `src/hooks`, `src/utils`, `src/navigation`
- Installed necessary dependencies: `@react-navigation/native`, `@react-navigation/native-stack`, `@react-native-async-storage/async-storage`, `axios`
- Set up TypeScript configuration

**How it helped:**
Saved significant time in initial setup.

---

### Prompt 2: TypeScript Types and API Service

**Prompt:**
```
Create TypeScript interfaces for products from fakestoreapi.com 

**AI Output:**
```typescript
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}



**How it helped:**
- Proper error handling
- Clean service layer architecture

---



