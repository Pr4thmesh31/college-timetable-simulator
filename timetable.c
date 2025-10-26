#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 20

struct Class {
    char name[50];
    int startTime;
    int duration;
    int priority;
    int waiting;
    int endTime;
};

void fcfs(struct Class c[], int n){
    int time=0;
    for(int i=0;i<n;i++){
        if(time < c[i].startTime) time = c[i].startTime;
        c[i].waiting = time - c[i].startTime;
        c[i].endTime = time + c[i].duration;
        time += c[i].duration;
    }
}

void sjf(struct Class c[], int n){
    int completed[MAX]={0}, done=0, time=0;
    while(done<n){
        int idx=-1, minDur=10000;
        for(int i=0;i<n;i++){
            if(!completed[i] && c[i].startTime<=time && c[i].duration<minDur){
                minDur = c[i].duration; idx=i;
            }
        }
        if(idx==-1){ time++; continue; }
        c[idx].waiting = time - c[idx].startTime;
        c[idx].endTime = time + c[idx].duration;
        time += c[idx].duration;
        completed[idx]=1; done++;
    }
}

void priorityScheduling(struct Class c[], int n){
    int completed[MAX]={0}, done=0, time=0;
    while(done<n){
        int idx=-1, highPri=10000;
        for(int i=0;i<n;i++){
            if(!completed[i] && c[i].startTime<=time && c[i].priority<highPri){
                highPri = c[i].priority; idx=i;
            }
        }
        if(idx==-1){ time++; continue; }
        c[idx].waiting = time - c[idx].startTime;
        c[idx].endTime = time + c[idx].duration;
        time += c[idx].duration;
        completed[idx]=1; done++;
    }
}

int main(){
    struct Class c[MAX], copy[MAX];
    int n;
    printf("Enter number of classes: ");
    scanf("%d",&n);
    for(int i=0;i<n;i++){
        printf("Class %d Name: ", i+1);
        scanf(" %[^\n]s", c[i].name);  // read full line
        printf("Start Time Duration Priority (space separated): ");
        scanf("%d %d %d",&c[i].startTime,&c[i].duration,&c[i].priority);
    }

    memcpy(copy,c,sizeof(c));

    int choice;
    printf("\nSelect Scheduling Algorithm:\n1.FCFS 2.SJF 3.Priority\nChoice: ");
    scanf("%d",&choice);

    switch(choice){
        case 1: fcfs(copy,n); break;
        case 2: sjf(copy,n); break;
        case 3: priorityScheduling(copy,n); break;
        default: printf("Invalid choice\n"); return 0;
    }

    printf("\nClass Schedule:\n");
    printf("Name\tStart\tDuration\tPriority\tWaiting\tEnd\n");
    for(int i=0;i<n;i++){
        printf("%s\t%d\t%d\t\t%d\t\t%d\t%d\n",
            copy[i].name,copy[i].startTime,copy[i].duration,
            copy[i].priority,copy[i].waiting,copy[i].endTime);
    }
    return 0;
}
