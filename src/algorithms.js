export const algorithms = [
  {
    name: 'Dijkstra',
    code: `vector<int> dijkstra(int n, int start, const vector<vector<pair<int,int>>>& adj) {
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[start] = 0;
  using P = pair<int,int>;
  priority_queue<P, vector<P>, greater<P>> pq;
  pq.push({0, start});
  while (!pq.empty()) {
    auto [d, u] = pq.top();
    pq.pop();
    if (d != dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}`,
  },
  {
    name: 'BFS',
    code: `vector<int> bfs(int start, const vector<vector<int>>& adj) {
  int n = (int)adj.size();
  vector<int> dist(n, -1);
  queue<int> q;
  dist[start] = 0;
  q.push(start);
  while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : adj[u]) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        q.push(v);
      }
    }
  }
  return dist;
}`,
  },
  {
    name: 'DFS',
    code: `void dfs(int u, const vector<vector<int>>& adj, vector<int>& vis) {
  vis[u] = 1;
  for (int v : adj[u]) {
    if (!vis[v]) {
      dfs(v, adj, vis);
    }
  }
}

bool has_path_dfs(int a, int b, const vector<vector<int>>& adj) {
  int n = (int)adj.size();
  vector<int> vis(n, 0);
  dfs(a, adj, vis);
  return vis[b] == 1;
}`,
  },
  {
    name: 'Binary Search',
    code: `int lower_bound_bs(const vector<int>& a, int x) {
  int lo = 0, hi = (int)a.size();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

bool binary_search_exists(const vector<int>& a, int x) {
  int i = lower_bound_bs(a, x);
  return i < (int)a.size() && a[i] == x;
}`,
  },
  {
    name: 'Merge Sort',
    code: `void merge_sort(vector<int>& a, int l, int r) {
  if (r - l <= 1) return;
  int m = l + (r - l) / 2;
  merge_sort(a, l, m);
  merge_sort(a, m, r);
  vector<int> tmp;
  int i = l, j = m;
  while (i < m || j < r) {
    if (j == r || (i < m && a[i] <= a[j])) tmp.push_back(a[i++]);
    else tmp.push_back(a[j++]);
  }
  for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
}`,
  },
  {
    name: 'Quick Sort',
    code: `int partition(vector<int>& a, int lo, int hi) {
  int pivot = a[hi];
  int i = lo;
  for (int j = lo; j < hi; j++) {
    if (a[j] <= pivot) swap(a[i++], a[j]);
  }
  swap(a[i], a[hi]);
  return i;
}

void quick_sort(vector<int>& a, int lo, int hi) {
  if (lo >= hi) return;
  int p = partition(a, lo, hi);
  quick_sort(a, lo, p - 1);
  quick_sort(a, p + 1, hi);
}`,
  },
  {
    name: 'Heap Sort',
    code: `void heapify(vector<int>& a, int n, int i) {
  int best = i, l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && a[l] > a[best]) best = l;
  if (r < n && a[r] > a[best]) best = r;
  if (best != i) {
    swap(a[i], a[best]);
    heapify(a, n, best);
  }
}

void heap_sort(vector<int>& a) {
  int n = (int)a.size();
  for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
  for (int i = n - 1; i > 0; i--) {
    swap(a[0], a[i]);
    heapify(a, i, 0);
  }
}`,
  },
  {
    name: 'Insertion Sort',
    code: `void insertion_sort(vector<int>& a) {
  int n = (int)a.size();
  for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
  },
  {
    name: 'Bellman-Ford',
    code: `struct Edge { int u, v, w; };

vector<int> bellman_ford(int n, int s, const vector<Edge>& edges) {
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[s] = 0;
  for (int it = 0; it < n - 1; it++) {
    for (auto& e : edges) {
      if (dist[e.u] < INF && dist[e.u] + e.w < dist[e.v])
        dist[e.v] = dist[e.u] + e.w;
    }
  }
  return dist;
}`,
  },
  {
    name: 'Floyd-Warshall',
    code: `vector<vector<int>> floyd_warshall(int n, const vector<vector<int>>& g) {
  const int INF = 1e9;
  auto d = g;
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        if (d[i][k] < INF && d[k][j] < INF)
          d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
  return d;
}`,
  },
  {
    name: 'Kruskal MST',
    code: `struct DSU {
  vector<int> p, r;
  DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (r[a] < r[b]) swap(a, b);
    p[b] = a;
    if (r[a] == r[b]) r[a]++;
    return true;
  }
};

int kruskal(int n, vector<tuple<int,int,int>> edges) {
  sort(edges.begin(), edges.end());
  DSU dsu(n);
  int cost = 0, cnt = 0;
  for (auto [w, u, v] : edges) {
    if (dsu.unite(u, v)) { cost += w; cnt++; }
  }
  return cnt == n - 1 ? cost : -1;
}`,
  },
  {
    name: 'Prim MST',
    code: `int prim(int n, const vector<vector<pair<int,int>>>& adj) {
  const int INF = 1e9;
  vector<int> minw(n, INF), vis(n, 0);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  minw[0] = 0;
  pq.push({0, 0});
  int total = 0, taken = 0;
  while (!pq.empty() && taken < n) {
    auto [w, u] = pq.top();
    pq.pop();
    if (vis[u]) continue;
    vis[u] = 1;
    total += w;
    taken++;
    for (auto [v, c] : adj[u]) {
      if (!vis[v] && c < minw[v]) {
        minw[v] = c;
        pq.push({c, v});
      }
    }
  }
  return taken == n ? total : -1;
}`,
  },
  {
    name: 'Topological Sort (Kahn)',
    code: `vector<int> topo_sort_kahn(const vector<vector<int>>& adj) {
  int n = (int)adj.size();
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++)
    for (int v : adj[u]) indeg[v]++;
  queue<int> q;
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
  while (!q.empty()) {
    int u = q.front();
    q.pop();
    order.push_back(u);
    for (int v : adj[u]) {
      if (--indeg[v] == 0) q.push(v);
    }
  }
  return (int)order.size() == n ? order : vector<int>();
}`,
  },
  {
    name: 'Topological Sort (DFS)',
    code: `void topo_dfs(int u, const vector<vector<int>>& adj,
                vector<int>& vis, vector<int>& order) {
  vis[u] = 1;
  for (int v : adj[u]) {
    if (!vis[v]) topo_dfs(v, adj, vis, order);
  }
  order.push_back(u);
}

vector<int> topo_sort_dfs(int n, const vector<vector<int>>& adj) {
  vector<int> vis(n, 0), order;
  for (int i = 0; i < n; i++)
    if (!vis[i]) topo_dfs(i, adj, vis, order);
  reverse(order.begin(), order.end());
  return order;
}`,
  },
  {
    name: 'Union-Find (DSU)',
    code: `struct DSU {
  vector<int> p, sz;
  DSU(int n) : p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (sz[a] < sz[b]) swap(a, b);
    p[b] = a;
    sz[a] += sz[b];
    return true;
  }
  bool same(int a, int b) { return find(a) == find(b); }
};`,
  },
  {
    name: 'Fenwick Tree (BIT)',
    code: `struct Fenwick {
  int n;
  vector<long long> bit;
  Fenwick(int n) : n(n), bit(n + 1) {}
  void add(int i, long long v) {
    for (; i <= n; i += i & -i) bit[i] += v;
  }
  long long sum(int i) {
    long long s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  }
  long long range_sum(int l, int r) { return sum(r) - sum(l - 1); }
};`,
  },
  {
    name: 'Segment Tree',
    code: `struct SegTree {
  int n;
  vector<long long> t;
  SegTree(const vector<int>& a) {
    n = 1;
    while (n < (int)a.size()) n <<= 1;
    t.assign(2 * n, 0);
    for (int i = 0; i < (int)a.size(); i++) t[n + i] = a[i];
    for (int i = n - 1; i > 0; i--) t[i] = t[2 * i] + t[2 * i + 1];
  }
  void set(int i, long long v) {
    for (t[i += n] = v; i > 1; i >>= 1) t[i / 2] = t[i] + t[i ^ 1];
  }
  long long q(int l, int r) {
    long long res = 0;
    for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
      if (l & 1) res += t[l++];
      if (r & 1) res += t[--r];
    }
    return res;
  }
};`,
  },
  {
    name: 'Trie',
    code: `struct Trie {
  struct Node { array<int,26> nxt; bool end = false; };
  vector<Node> tr;
  Trie() { tr.emplace_back(); }
  void insert(const string& s) {
    int u = 0;
    for (char c : s) {
      int k = c - 'a';
      if (!tr[u].nxt[k]) {
        tr[u].nxt[k] = (int)tr.size();
        tr.emplace_back();
      }
      u = tr[u].nxt[k];
    }
    tr[u].end = true;
  }
  bool search(const string& s) const {
    int u = 0;
    for (char c : s) {
      int k = c - 'a';
      if (!tr[u].nxt[k]) return false;
      u = tr[u].nxt[k];
    }
    return tr[u].end;
  }
};`,
  },
  {
    name: 'KMP',
    code: `vector<int> kmp_pi(const string& s) {
  int n = (int)s.size();
  vector<int> pi(n);
  for (int i = 1; i < n; i++) {
    int j = pi[i - 1];
    while (j > 0 && s[i] != s[j]) j = pi[j - 1];
    if (s[i] == s[j]) j++;
    pi[i] = j;
  }
  return pi;
}

vector<int> kmp_find(const string& text, const string& pat) {
  vector<int> occ, pi = kmp_pi(pat);
  for (int i = 0, j = 0; i < (int)text.size(); i++) {
    while (j && text[i] != pat[j]) j = pi[j - 1];
    if (text[i] == pat[j]) j++;
    if (j == (int)pat.size()) occ.push_back(i - j + 1);
  }
  return occ;
}`,
  },
  {
    name: '0-1 Knapsack',
    code: `int knapsack_01(const vector<int>& w, const vector<int>& val, int cap) {
  int n = (int)w.size();
  vector<int> dp(cap + 1, 0);
  for (int i = 0; i < n; i++) {
    for (int c = cap; c >= w[i]; c--) {
      dp[c] = max(dp[c], dp[c - w[i]] + val[i]);
    }
  }
  return dp[cap];
}`,
  },
  {
    name: 'Longest Common Subsequence',
    code: `int lcs(const string& a, const string& b) {
  int n = (int)a.size(), m = (int)b.size();
  vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
  for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
      if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
      else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[n][m];
}`,
  },
  {
    name: 'LIS (n log n)',
    code: `int lis_nlogn(const vector<int>& a) {
  vector<int> tail;
  for (int x : a) {
    auto it = lower_bound(tail.begin(), tail.end(), x);
    if (it == tail.end()) tail.push_back(x);
    else *it = x;
  }
  return (int)tail.size();
}`,
  },
  {
    name: 'Kadane Max Subarray',
    code: `int kadane(const vector<int>& a) {
  int best = a[0], cur = a[0];
  for (int i = 1; i < (int)a.size(); i++) {
    cur = max(a[i], cur + a[i]);
    best = max(best, cur);
  }
  return best;
}`,
  },
  {
    name: 'Coin Change (Unbounded)',
    code: `int coin_change_min(vector<int> coins, int amount) {
  const int INF = 1e9;
  vector<int> dp(amount + 1, INF);
  dp[0] = 0;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) {
      if (c <= x) dp[x] = min(dp[x], dp[x - c] + 1);
    }
  }
  return dp[amount] < INF ? dp[amount] : -1;
}`,
  },
  {
    name: 'Edit Distance',
    code: `int edit_distance(const string& a, const string& b) {
  int n = (int)a.size(), m = (int)b.size();
  vector<vector<int>> dp(n + 1, vector<int>(m + 1));
  for (int i = 0; i <= n; i++) dp[i][0] = i;
  for (int j = 0; j <= m; j++) dp[0][j] = j;
  for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
      int cost = a[i - 1] == b[j - 1] ? 0 : 1;
      dp[i][j] = min({dp[i - 1][j] + 1, dp[i][j - 1] + 1,
                      dp[i - 1][j - 1] + cost});
    }
  }
  return dp[n][m];
}`,
  },
  {
    name: 'House Robber',
    code: `int house_robber(const vector<int>& nums) {
  int n = (int)nums.size();
  if (n == 0) return 0;
  if (n == 1) return nums[0];
  int prev2 = nums[0], prev1 = max(nums[0], nums[1]);
  for (int i = 2; i < n; i++) {
    int cur = max(prev1, prev2 + nums[i]);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
  },
  {
    name: 'Word Break',
    code: `bool word_break(const string& s, const vector<string>& dict) {
  int n = (int)s.size();
  vector<int> dp(n + 1, 0);
  dp[0] = 1;
  for (int i = 0; i < n; i++) {
    if (!dp[i]) continue;
    for (const string& w : dict) {
      int m = (int)w.size();
      if (i + m <= n && s.compare(i, m, w) == 0) dp[i + m] = 1;
    }
  }
  return dp[n];
}`,
  },
  {
    name: 'Subset Sum',
    code: `bool subset_sum(const vector<int>& a, int target) {
  vector<char> dp(target + 1, 0);
  dp[0] = 1;
  for (int x : a) {
    for (int s = target; s >= x; s--) {
      if (dp[s - x]) dp[s] = 1;
    }
  }
  return dp[target];
}`,
  },
  {
    name: 'N-Queens',
    code: `void nqueens_bt(int r, int n, vector<int>& col,
                 vector<int>& d1, vector<int>& d2, int& ans) {
  if (r == n) { ans++; return; }
  for (int c = 0; c < n; c++) {
    if (col[c] || d1[r + c] || d2[r - c + n - 1]) continue;
    col[c] = d1[r + c] = d2[r - c + n - 1] = 1;
    nqueens_bt(r + 1, n, col, d1, d2, ans);
    col[c] = d1[r + c] = d2[r - c + n - 1] = 0;
  }
}

int total_n_queens(int n) {
  vector<int> col(n), d1(2 * n), d2(2 * n);
  int ans = 0;
  nqueens_bt(0, n, col, d1, d2, ans);
  return ans;
}`,
  },
  {
    name: 'Rat in a Maze',
    code: `bool rat_maze(vector<string>& g, int r, int c, int n, int m) {
  if (r < 0 || c < 0 || r >= n || c >= m || g[r][c] == '0') return false;
  if (r == n - 1 && c == m - 1) return true;
  g[r][c] = '0';
  bool ok = rat_maze(g, r + 1, c, n, m) || rat_maze(g, r, c + 1, n, m);
  g[r][c] = '1';
  return ok;
}`,
  },
  {
    name: 'Sliding Window Maximum',
    code: `vector<int> sliding_window_max(const vector<int>& a, int k) {
  deque<int> dq;
  vector<int> res;
  for (int i = 0; i < (int)a.size(); i++) {
    while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) res.push_back(a[dq.front()]);
  }
  return res;
}`,
  },
  {
    name: 'Merge Intervals',
    code: `vector<vector<int>> merge_intervals(vector<vector<int>> iv) {
  if (iv.empty()) return {};
  sort(iv.begin(), iv.end());
  vector<vector<int>> out = {iv[0]};
  for (int i = 1; i < (int)iv.size(); i++) {
    auto& last = out.back();
    if (iv[i][0] <= last[1]) last[1] = max(last[1], iv[i][1]);
    else out.push_back(iv[i]);
  }
  return out;
}`,
  },
  {
    name: 'Next Permutation',
    code: `void next_permutation_vec(vector<int>& a) {
  int i = (int)a.size() - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i < 0) { reverse(a.begin(), a.end()); return; }
  int j = (int)a.size() - 1;
  while (a[j] <= a[i]) j--;
  swap(a[i], a[j]);
  reverse(a.begin() + i + 1, a.end());
}`,
  },
  {
    name: 'Rotated Array Search',
    code: `int search_rotated(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == target) return mid;
    if (a[lo] <= a[mid]) {
      if (a[lo] <= target && target < a[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (a[mid] < target && target <= a[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
  },
  {
    name: 'Binary Exponentiation',
    code: `long long binpow(long long a, long long e, long long mod) {
  long long r = 1 % mod;
  a %= mod;
  while (e > 0) {
    if (e & 1) r = (r * a) % mod;
    a = (a * a) % mod;
    e >>= 1;
  }
  return r;
}`,
  },
  {
    name: 'GCD / Euclidean',
    code: `long long gcd_ll(long long a, long long b) {
  while (b) {
    long long t = a % b;
    a = b;
    b = t;
  }
  return abs(a);
}

long long lcm_ll(long long a, long long b) {
  return a / gcd_ll(a, b) * b;
}`,
  },
  {
    name: 'Sieve of Eratosthenes',
    code: `vector<char> sieve(int n) {
  vector<char> is_prime(n + 1, true);
  is_prime[0] = is_prime[1] = false;
  for (int i = 2; i * i <= n; i++) {
    if (is_prime[i]) {
      for (int j = i * i; j <= n; j += i) is_prime[j] = false;
    }
  }
  return is_prime;
}`,
  },
  {
    name: 'Modular Inverse (Fermat)',
    code: `long long modpow(long long a, long long e, long long mod) {
  long long r = 1;
  while (e) {
    if (e & 1) r = r * a % mod;
    a = a * a % mod;
    e >>= 1;
  }
  return r;
}

long long modinv_prime(long long a, long long p) {
  return modpow(a, p - 2, p);
}`,
  },
  {
    name: 'Bipartite Check (BFS)',
    code: `bool is_bipartite(int n, const vector<vector<int>>& adj) {
  vector<int> color(n, -1);
  for (int s = 0; s < n; s++) {
    if (color[s] != -1) continue;
    queue<int> q;
    color[s] = 0;
    q.push(s);
    while (!q.empty()) {
      int u = q.front();
      q.pop();
      for (int v : adj[u]) {
        if (color[v] == -1) {
          color[v] = color[u] ^ 1;
          q.push(v);
        } else if (color[v] == color[u]) {
          return false;
        }
      }
    }
  }
  return true;
}`,
  },
  {
    name: 'Cycle Detection (Undirected)',
    code: `bool has_cycle_undirected(int n, const vector<vector<int>>& adj) {
  vector<int> vis(n, 0);
  function<bool(int,int)> dfs = [&](int u, int p) {
    vis[u] = 1;
    for (int v : adj[u]) {
      if (v == p) continue;
      if (vis[v]) return true;
      if (dfs(v, u)) return true;
    }
    return false;
  };
  for (int i = 0; i < n; i++)
    if (!vis[i] && dfs(i, -1)) return true;
  return false;
}`,
  },
  {
    name: 'Tarjan SCC',
    code: `void tarjan(int u, const vector<vector<int>>& adj,
             vector<int>& disc, vector<int>& low, vector<int>& st,
             vector<char>& onst, int& t, int& scc) {
  disc[u] = low[u] = ++t;
  st.push_back(u);
  onst[u] = 1;
  for (int v : adj[u]) {
    if (!disc[v]) tarjan(v, adj, disc, low, st, onst, t, scc);
    if (onst[v]) low[u] = min(low[u], low[v]);
  }
  if (low[u] == disc[u]) {
    while (true) {
      int x = st.back();
      st.pop_back();
      onst[x] = 0;
      if (x == u) break;
    }
    scc++;
  }
}`,
  },
  {
    name: 'Quickselect (k-th)',
    code: `int partition_qs(vector<int>& a, int lo, int hi) {
  int pivot = a[hi];
  int i = lo;
  for (int j = lo; j < hi; j++)
    if (a[j] <= pivot) swap(a[i++], a[j]);
  swap(a[i], a[hi]);
  return i;
}

int quickselect(vector<int> a, int k) {
  int lo = 0, hi = (int)a.size() - 1;
  while (true) {
    int p = partition_qs(a, lo, hi);
    if (p == k) return a[p];
    if (k < p) hi = p - 1;
    else lo = p + 1;
  }
}`,
  },
  {
    name: 'Count Inversions',
    code: `long long inv_merge(vector<int>& a, int l, int m, int r) {
  vector<int> L(a.begin() + l, a.begin() + m);
  vector<int> R(a.begin() + m, a.begin() + r);
  long long inv = 0;
  int i = 0, j = 0, k = l;
  while (i < (int)L.size() && j < (int)R.size()) {
    if (L[i] <= R[j]) a[k++] = L[i++];
    else { inv += (int)L.size() - i; a[k++] = R[j++]; }
  }
  while (i < (int)L.size()) a[k++] = L[i++];
  while (j < (int)R.size()) a[k++] = R[j++];
  return inv;
}

long long count_inv(vector<int>& a, int l, int r) {
  if (r - l <= 1) return 0;
  int m = l + (r - l) / 2;
  return count_inv(a, l, m) + count_inv(a, m, r) + inv_merge(a, l, m, r);
}`,
  },
  {
    name: 'Rabin-Karp',
    code: `vector<int> rabin_karp(const string& s, const string& pat) {
  const long long base = 131, mod = 1e9 + 7;
  int n = (int)s.size(), m = (int)pat.size();
  if (m > n) return {};
  long long hp = 0, hs = 0, pw = 1;
  for (int i = 0; i < m; i++) {
    hp = (hp * base + pat[i]) % mod;
    hs = (hs * base + s[i]) % mod;
    if (i) pw = pw * base % mod;
  }
  vector<int> res;
  for (int i = 0; i <= n - m; i++) {
    if (hs == hp && s.compare(i, m, pat) == 0) res.push_back(i);
    if (i + m < n)
      hs = ((hs - s[i] * pw % mod + mod) * base + s[i + m]) % mod;
  }
  return res;
}`,
  },
  {
    name: 'Z-Function',
    code: `vector<int> z_function(const string& s) {
  int n = (int)s.size();
  vector<int> z(n);
  for (int i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r) z[i] = min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
  }
  return z;
}`,
  },
  {
    name: 'Sparse Table (RMQ)',
    code: `struct SparseTable {
  int n, LOG;
  vector<vector<int>> st;
  SparseTable(const vector<int>& a) {
    n = (int)a.size();
    LOG = 32 - __builtin_clz(max(1, n));
    st.assign(LOG, vector<int>(n));
    st[0] = a;
    for (int k = 1; k < LOG; k++) {
      for (int i = 0; i + (1 << k) <= n; i++) {
        st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
      }
    }
  }
  int query(int l, int r) {
    int k = 31 - __builtin_clz(r - l + 1);
    return min(st[k][l], st[k][r - (1 << k) + 1]);
  }
};`,
  },
  {
    name: 'LCA (Binary Lifting)',
    code: `struct LCA {
  int n, L;
  vector<int> depth;
  vector<vector<int>> up;
  LCA(int root, const vector<vector<int>>& adj) {
    n = (int)adj.size();
    L = 1;
    while ((1 << L) <= n) L++;
    depth.assign(n, -1);
    up.assign(L, vector<int>(n, -1));
    function<void(int,int)> dfs = [&](int u, int p) {
      up[0][u] = p;
      for (int k = 1; k < L; k++) {
        int mid = up[k - 1][u];
        up[k][u] = mid < 0 ? -1 : up[k - 1][mid];
      }
      for (int v : adj[u]) if (v != p) {
        depth[v] = depth[u] + 1;
        dfs(v, u);
      }
    };
    depth[root] = 0;
    dfs(root, -1);
  }
  int lift(int u, int d) {
    for (int k = 0; d; k++, d >>= 1)
      if (d & 1) u = up[k][u];
    return u;
  }
};`,
  },
  {
    name: 'Edmonds-Karp (Max Flow)',
    code: `int edmonds_karp(vector<vector<int>> cap, int s, int t) {
  int n = (int)cap.size(), flow = 0;
  while (true) {
    vector<int> par(n, -1);
    queue<int> q;
    par[s] = s;
    q.push(s);
    while (!q.empty()) {
      int u = q.front();
      q.pop();
      for (int v = 0; v < n; v++) {
        if (par[v] == -1 && cap[u][v] > 0) {
          par[v] = u;
          q.push(v);
        }
      }
    }
    if (par[t] == -1) break;
    int add = INT_MAX;
    for (int v = t; v != s; v = par[v])
      add = min(add, cap[par[v]][v]);
    for (int v = t; v != s; v = par[v]) {
      int p = par[v];
      cap[p][v] -= add;
      cap[v][p] += add;
    }
    flow += add;
  }
  return flow;
}`,
  },
  {
    name: 'Longest Palindromic Substring',
    code: `string longest_palindrome(const string& s) {
  int n = (int)s.size(), L = 0, start = 0;
  for (int c = 0; c < n; c++) {
    auto expand = [&](int l, int r) {
      while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
      if (r - l - 1 > L) { L = r - l - 1; start = l + 1; }
    };
    expand(c, c);
    expand(c, c + 1);
  }
  return s.substr(start, L);
}`,
  },
  {
    name: 'Jump Game',
    code: `bool can_jump(const vector<int>& nums) {
  int reach = 0;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (i > reach) return false;
    reach = max(reach, i + nums[i]);
  }
  return true;
}`,
  },
  {
    name: 'Activity Selection',
    code: `int max_activities(vector<pair<int,int>> act) {
  sort(act.begin(), act.end(), [](auto& a, auto& b) {
    return a.second < b.second;
  });
  int cnt = 0, end = -1e9;
  for (auto& p : act) {
    if (p.first >= end) {
      cnt++;
      end = p.second;
    }
  }
  return cnt;
}`,
  },
  {
    name: 'Stack Valid Parentheses',
    code: `bool is_valid_parentheses(const string& s) {
  stack<char> st;
  for (char c : s) {
    if (c == '(' || c == '[' || c == '{') st.push(c);
    else {
      if (st.empty()) return false;
      char t = st.top();
      st.pop();
      if ((c == ')' && t != '(') || (c == ']' && t != '[') ||
          (c == '}' && t != '{'))
        return false;
    }
  }
  return st.empty();
}`,
  },
  {
    name: 'Reverse Linked List',
    code: `struct ListNode {
  int val;
  ListNode* next;
};

ListNode* reverse_list(ListNode* head) {
  ListNode *prev = nullptr, *cur = head;
  while (cur) {
    ListNode* nxt = cur->next;
    cur->next = prev;
    prev = cur;
    cur = nxt;
  }
  return prev;
}`,
  },
  {
    name: 'Detect Cycle (Linked List)',
    code: `struct ListNode { int val; ListNode* next; };

bool has_cycle_list(ListNode* head) {
  ListNode *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
  },
  {
    name: 'Two Pointers (Sorted Two Sum)',
    code: `pair<int,int> two_sum_sorted(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1;
  while (lo < hi) {
    int s = a[lo] + a[hi];
    if (s == target) return {lo, hi};
    if (s < target) lo++;
    else hi--;
  }
  return {-1, -1};
}`,
  },
  {
    name: 'Prefix Sum Range',
    code: `struct PrefixSum {
  vector<long long> p;
  PrefixSum(const vector<int>& a) {
    p.resize(a.size() + 1);
    for (int i = 0; i < (int)a.size(); i++)
      p[i + 1] = p[i] + a[i];
  }
  long long range(int l, int r) { return p[r + 1] - p[l]; }
};`,
  },
  {
    name: 'Meet in the Middle',
    code: `bool subset_sum_mitm(const vector<int>& a, int target) {
  int n = (int)a.size(), n1 = n / 2;
  vector<int> L, R;
  for (int mask = 0; mask < (1 << n1); mask++) {
    int s = 0;
    for (int i = 0; i < n1; i++) if (mask >> i & 1) s += a[i];
    L.push_back(s);
  }
  for (int mask = 0; mask < (1 << (n - n1)); mask++) {
    int s = 0;
    for (int i = 0; i < n - n1; i++) if (mask >> i & 1) s += a[n1 + i];
    R.push_back(s);
  }
  sort(R.begin(), R.end());
  for (int x : L)
    if (binary_search(R.begin(), R.end(), target - x)) return true;
  return false;
}`,
  },
  {
    name: 'Bitmask DP (Assignments)',
    code: `int assign_dp(const vector<vector<int>>& cost) {
  int n = (int)cost.size();
  vector<int> dp(1 << n, 1e9);
  dp[0] = 0;
  for (int mask = 0; mask < (1 << n); mask++) {
    int i = __builtin_popcount(mask);
    if (i >= n) continue;
    for (int j = 0; j < n; j++) {
      if (mask >> j & 1) continue;
      int nm = mask | (1 << j);
      dp[nm] = min(dp[nm], dp[mask] + cost[i][j]);
    }
  }
  return dp[(1 << n) - 1];
}`,
  },
  {
    name: 'Rod Cutting',
    code: `int rod_cutting(const vector<int>& price) {
  int n = (int)price.size();
  vector<int> dp(n + 1, 0);
  for (int len = 1; len <= n; len++) {
    for (int cut = 1; cut <= len; cut++) {
      dp[len] = max(dp[len], price[cut - 1] + dp[len - cut]);
    }
  }
  return dp[n];
}`,
  },
  {
    name: 'Matrix Chain Multiplication',
    code: `int matrix_chain_order(const vector<int>& dim) {
  int n = (int)dim.size() - 1;
  vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int len = 2; len <= n; len++) {
    for (int i = 0; i + len - 1 < n; i++) {
      int j = i + len - 1;
      dp[i][j] = 1e9;
      for (int k = i; k < j; k++) {
        int cost = dp[i][k] + dp[k + 1][j] + dim[i] * dim[k + 1] * dim[j + 1];
        dp[i][j] = min(dp[i][j], cost);
      }
    }
  }
  return n ? dp[0][n - 1] : 0;
}`,
  },
  {
    name: 'Dutch National Flag',
    code: `void sort_colors(vector<int>& a) {
  int lo = 0, mid = 0, hi = (int)a.size() - 1;
  while (mid <= hi) {
    if (a[mid] == 0) swap(a[lo++], a[mid++]);
    else if (a[mid] == 1) mid++;
    else swap(a[mid], a[hi--]);
  }
}`,
  },
  {
    name: 'Sqrt Decomposition',
    code: `struct SqrtDecomp {
  int n, B;
  vector<long long> a, block;
  SqrtDecomp(const vector<int>& v) {
    n = (int)v.size();
    B = max(1, (int)sqrt(n));
    a.assign(n, 0);
    block.assign((n + B - 1) / B, 0);
    for (int i = 0; i < n; i++) add(i, v[i]);
  }
  void add(int i, long long v) {
    a[i] += v;
    block[i / B] += v;
  }
  long long prefix(int r) {
    long long s = 0;
    int br = r / B;
    for (int b = 0; b < br; b++) s += block[b];
    for (int i = br * B; i <= r; i++) s += a[i];
    return s;
  }
};`,
  },
];
