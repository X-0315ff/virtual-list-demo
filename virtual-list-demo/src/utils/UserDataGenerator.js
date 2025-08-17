
// 生成用户数据函数
export default function generateUsers(count = 10000) {
  return Array.from({ length: count }, (value, index) => ({
    id: index,             
    text: `用户 ${index + 1}`, 
    avatar: ''                
  }))
}


