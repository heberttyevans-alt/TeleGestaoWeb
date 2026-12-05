const API_BASE_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/+$/, "");

// Monta a URL completa garantindo a barra inicial
export const apiUrl = (path) => {
    const caminho = path.startsWith("/") ? path : `/${path}`;
    return `${API_BASE_URL}${caminho}`;
};

// Converte um objeto { status: "aberto", busca: "alpha" } em "?status=aberto&busca=alpha"
const montarQuery = (params = {}) => {
    const search = new URLSearchParams();

    Object.entries(params).forEach(([chave, valor]) => {
        if (valor !== undefined && valor !== null && valor !== "") {
            search.append(chave, String(valor));
        }
    });

    const queryString = search.toString();
    return queryString ? `?${queryString}` : "";
};

// Função central de comunicação HTTP com o teleGestaoBackend
export const apiRequest = async (
    path,
    { token, method = "GET", body, headers: customHeaders = {} } = {},
) => {
    const headers = {
        Accept: "application/json",
        ...customHeaders,
    };

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    // Usa o token passado por parâmetro ou busca o JWT salvo no navegador
    const tokenFinal = token ?? localStorage.getItem("token");
    if (tokenFinal) {
        headers.Authorization = `Bearer ${tokenFinal}`;
    }

    let response;

    try {
        response = await fetch(apiUrl(path), {
            method,
            headers,
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    } catch (error) {
        throw new Error(
            `Não foi possível conectar à API. Verifique se o backend está rodando. (${error.message})`,
        );
    }

    // Lê como texto primeiro para não quebrar se a resposta vier vazia
    const textoResposta = await response.text();
    let resultado = null;

    if (textoResposta) {
        try {
            resultado = JSON.parse(textoResposta);
        } catch {
            throw new Error("A API retornou uma resposta inválida.");
        }
    }

    if (!response.ok) {
        const erro = new Error(
            resultado?.erro ||
            resultado?.mensagem ||
            `A requisição falhou (${response.status}).`,
        );
        erro.status = response.status;
        throw erro;
    }

    return resultado;
};

export const api = {
    get: (path, options) => apiRequest(path, { ...options, method: "GET" }),
    post: (path, body, options) => apiRequest(path, { ...options, method: "POST", body }),
    put: (path, body, options) => apiRequest(path, { ...options, method: "PUT", body }),
    patch: (path, body, options) => apiRequest(path, { ...options, method: "PATCH", body }),
    delete: (path, options) => apiRequest(path, { ...options, method: "DELETE" }),
};

// Saúde da API
export const verificarSaudeApi = () => api.get("/api/health");

// --- Autenticação (/api/auth) ---
export const login = (email, senha) =>
    api.post("/api/auth/login-admin", { email, senha });

export const obterPerfil = () => api.get("/api/auth/me");

export const atualizarPreferencias = async (preferencias) => {
    const res = await api.patch("/api/auth/me", preferencias);
    return res.dados;
};

export const alterarSenha = (senhaAtual, novaSenha) =>
    api.patch("/api/auth/alterar-senha", { senhaAtual, novaSenha });

// --- Dashboard (/api/dashboard) ---
export const obterDashboard = async () => {
    const res = await api.get("/api/dashboard");
    return res.dados;
};

// --- Ordens de Serviço (/api/ordens) ---
export const listarOrdens = async (filtros = {}) => {
    const res = await api.get(`/api/ordens${montarQuery(filtros)}`);
    return res.dados;
};

export const buscarOrdemPorId = async (id) => {
    const res = await api.get(`/api/ordens/${id}`);
    return res.dados;
};

export const criarOrdem = async (dadosOrdem) => {
    const res = await api.post("/api/ordens", dadosOrdem);
    return res.dados;
};

export const pegarOrdem = async (id) => {
    const res = await api.patch(`/api/ordens/${id}/pegar`);
    return res.dados;
};

export const atualizarStatusOrdem = async (id, status) => {
    const res = await api.patch(`/api/ordens/${id}/status`, { status });
    return res.dados;
};

// --- Clientes (/api/clientes) ---
export const listarClientes = async (filtros = {}) => {
    const res = await api.get(`/api/clientes${montarQuery(filtros)}`);
    return res.dados;
};

export const buscarClientePorId = async (id) => {
    const res = await api.get(`/api/clientes/${id}`);
    return res.dados;
};

export const criarCliente = async (dadosCliente) => {
    const res = await api.post("/api/clientes", dadosCliente);
    return res.dados;
};

export const atualizarCliente = async (id, dadosCliente) => {
    const res = await api.put(`/api/clientes/${id}`, dadosCliente);
    return res.dados;
};

export const deletarCliente = async (id) => {
    const res = await api.delete(`/api/clientes/${id}`);
    return res.dados;
};

// --- Usuários (/api/usuarios) ---
export const listarUsuarios = async () => {
    const res = await api.get("/api/usuarios");
    return res.dados;
};

export const buscarUsuarioPorId = async (id) => {
    const res = await api.get(`/api/usuarios/${id}`);
    return res.dados;
};

export const criarUsuario = async (dadosUsuario) => {
    const res = await api.post("/api/usuarios", dadosUsuario);
    return res.dados;
};