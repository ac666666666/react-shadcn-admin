import React, { useEffect, useState } from 'react';
import { getUsers, type User } from '@/api/admin/system';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, Phone, Building2 } from "lucide-react";

const Organization = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getUsers();
      if (res.code === 200) setUsers(res.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">组织架构管理</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <Card key={user.id} className="bg-slate-900/50 border-blue-900 text-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{user.name}</CardTitle>
              <div className={`px-2 py-0.5 rounded text-xs border ${
                user.role === 'admin' ? 'border-purple-500/50 text-purple-400 bg-purple-500/10' :
                user.role === 'manager' ? 'border-blue-500/50 text-blue-400 bg-blue-500/10' :
                user.role === 'farmer' ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                'border-amber-500/50 text-amber-400 bg-amber-500/10'
              }`}>
                {user.role === 'admin' ? '管理员' : 
                 user.role === 'manager' ? '生产经理' : 
                 user.role === 'farmer' ? '茶农' : '加工员'}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mt-2 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-slate-500" />
                  <span>{user.org}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-500" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-slate-500" />
                  <span className={user.status === 'active' ? 'text-green-400' : 'text-slate-500'}>
                    {user.status === 'active' ? '状态正常' : '已停用'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Organization;
