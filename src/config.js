// 夸克网盘配置文件
export const CONFIG = {
  // 基础URL
  BASE_URL: 'https://drive-pc.quark.cn',

  // 获取文档接口
  FETCH_FILES_URL: '/1/clouddrive/file/category',

  // 删除文件接口
  DELETE_FILES_URL: '/1/clouddrive/file/delete?pr=ucpro&fr=pc&uc_param_str=',

  // 请求头
  HEADERS: {
    'accept': 'application/json, text/plain, */*',
    'accept-language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'origin': 'https://pan.quark.cn',
    'priority': 'u=1, i',
    'referer': 'https://pan.quark.cn/',
    'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-site',
    'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36'
  },

  // Cookie信息（需要用户更新）
  COOKIE: '',

  // 分页参数
  PAGE_SIZE: 50,

  // 输出文件路径
  OUTPUT_FILE: './quark_files.csv'
};

// 获取请求参数
export function getFetchParams(page = 1) {
  return {
    pr: 'ucpro',
    fr: 'pc',
    uc_param_str: '',
    cat: 'document',
    _page: page,
    _size: CONFIG.PAGE_SIZE,
    _fetch_total: 1,
    _sort: 'file_type:asc,updated_at:asc'
  };
}

// 获取删除请求参数
export function getDeleteParams(fileIds, excludeIds = []) {
  return {
    action_type: 2,
    filelist: fileIds,
    exclude_fids: excludeIds
  };
}
