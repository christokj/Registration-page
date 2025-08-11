using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace StudentRegistration
{
    public partial class api : System.Web.UI.Page
    {

        public class users5
        {
            public string a0 { get; set; }
            public string a1 { get; set; }
            public string a2 { get; set; }
            public string a3 { get; set; }
            public string a4 { get; set; }
            public string a5 { get; set; }
            public string a6 { get; set; }
            public string a7 { get; set; }
            public string a8 { get; set; }
            public string a9 { get; set; }
            public string a10 { get; set; }
            public string ddlDistrict { get; set; }


        }

        protected void Page_Load(object sender, EventArgs e)
        {
           
        }

        [WebMethod]
        public static List<ListItem> dname()
        {
            string query = "SELECT DISTINCT dname FROM  district";
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                using (SqlCommand cmd = new SqlCommand(query))
                {
                    List<ListItem> State = new List<ListItem>();
                    cmd.CommandType = CommandType.Text;
                    cmd.Connection = con;
                    con.Open();
                    using (SqlDataReader sdr = cmd.ExecuteReader())
                    {
                        while (sdr.Read())
                        {
                            State.Add(new ListItem
                            {
                                Value = sdr["dname"].ToString(),
                                Text = sdr["dname"].ToString()
                            });
                        }
                    }
                    con.Close();
                    return State;
                }
            }
        }

        [WebMethod]
        public static List<ListItem> course_name()
        {
            string query = "SELECT DISTINCT course_name FROM  course";
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                using (SqlCommand cmd = new SqlCommand(query))
                {
                    List<ListItem> State = new List<ListItem>();
                    cmd.CommandType = CommandType.Text;
                    cmd.Connection = con;
                    con.Open();
                    using (SqlDataReader sdr = cmd.ExecuteReader())
                    {
                        while (sdr.Read())
                        {
                            State.Add(new ListItem
                            {
                                Value = sdr["course_name"].ToString(),
                                Text = sdr["course_name"].ToString()
                            });
                        }
                    }
                    con.Close();
                    return State;
                }
            }
        }

        [WebMethod]
        public static int Students(users5 user3)
        {

            #region dbsave
            int retVal = 0;
           
            string ConnectionString = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(ConnectionString))
            {

                string ren = "INSERT INTO student(s_name, s_gender, s_mob,  s_dob, reg_dt, did, course_id )output INSERTED.s_id values('" + user3.a0 + "', '" + user3.a1 + "', '" + user3.a2 + "',  '" + user3.a3 + "', '" + user3.a6 + "',  '" + user3.a4 + "', '" + user3.a5 + "')";

                using (SqlCommand cmd = new SqlCommand(ren, con))
                {

                    con.Open();
                    retVal = (int)cmd.ExecuteScalar();
                    con.Close();

                }

            }
            #endregion
            return retVal;
        }

        [WebMethod]
        public static List<ListItem> course_id()
        {
            string query = "SELECT DISTINCT course_name FROM  course";
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                using (SqlCommand cmd = new SqlCommand(query))
                {
                    List<ListItem> State = new List<ListItem>();
                    cmd.CommandType = CommandType.Text;
                    cmd.Connection = con;
                    con.Open();
                    using (SqlDataReader sdr = cmd.ExecuteReader())
                    {
                        while (sdr.Read())
                        {
                            State.Add(new ListItem
                            {
                                Value = sdr["course_name"].ToString(),
                                Text = sdr["course_name"].ToString()
                            });
                        }
                    }
                    con.Close();
                    return State;
                }
            }
        }

        [WebMethod]

        public static List<ListItem> did(users5 user3)
        {
            string query = "SELECT did FROM  district WHERE dname = ('" + user3.a4 + "')";
  
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                using (SqlCommand cmd = new SqlCommand(query))
                {
                    List<ListItem> State = new List<ListItem>();
                    cmd.CommandType = CommandType.Text;
                    cmd.Connection = con;
                    con.Open();
                    using (SqlDataReader sdr = cmd.ExecuteReader())
                    {
                        while (sdr.Read())
                        {
                            State.Add(new ListItem
                            {
                                Value = sdr["did"].ToString(),
                                Text = sdr["did"].ToString()
                            });
                        }
                    }
                    con.Close();
                    return State;
                }
            }
        }

        [WebMethod]

        public static List<ListItem> courseid(users5 user3)
        {
            string query = "SELECT course_id FROM  course WHERE course_name = ('" + user3.a5 + "')";

            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                using (SqlCommand cmd = new SqlCommand(query))
                {
                    List<ListItem> State = new List<ListItem>();
                    cmd.CommandType = CommandType.Text;
                    cmd.Connection = con;
                    con.Open();
                    using (SqlDataReader sdr = cmd.ExecuteReader())
                    {
                        while (sdr.Read())
                        {
                            State.Add(new ListItem
                            {
                                Value = sdr["course_id"].ToString(),
                                Text = sdr["course_id"].ToString()
                            });
                        }
                    }
                    con.Close();
                    return State;
                }
            }
        }

        [WebMethod]
        public static string Get_tbl_data()
        {
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                string query = @"SELECT 
                                    student.s_id,
                                    student.s_name,
                                    student.s_gender,
                                    student.s_mob,
                                    student.s_dob,
                                    student.did,
                                    district.dname AS district_name,
                                    student.course_id,
                                    course.course_name,
                                    student.reg_dt,
                                    student.status,
                                    student.review_dt
                                    FROM 
                                        student
                                    INNER JOIN 
                                        district ON student.did = district.did
                                    INNER JOIN 
                                        course ON student.course_id = course.course_id order by student.s_id desc
                              ";

                using (SqlCommand cmd = new SqlCommand(query, con))

                {
                    cmd.Connection = con;
                    DataSet ds = new DataSet();
                    using (SqlDataAdapter sda = new SqlDataAdapter(cmd))
                    {
                        sda.Fill(ds, "states");
                    }
                    return ds.GetXml();
                }
            }
        }

        
        [WebMethod]

        public static int upStdDt(users5 user3)
        {

            #region dbsave
            int retVal = 0;

            string ConnectionString = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(ConnectionString))
            {
                con.Open();

                int did = 0;
                using (SqlCommand getDid = new SqlCommand("SELECT did FROM district WHERE dname = @dname", con))
                {
                    getDid.Parameters.AddWithValue("@dname", user3.a5);
                    var result = getDid.ExecuteScalar();
                    if (result != null)
                        did = Convert.ToInt32(result);
                    else
                        throw new Exception("Invalid district name: " + user3.a5);
                }

                int courseId = 0;
                using (SqlCommand getCid = new SqlCommand("SELECT course_id FROM course WHERE course_name = @cname", con))
                {
                    getCid.Parameters.AddWithValue("@cname", user3.a6);
                    var result = getCid.ExecuteScalar();
                    if (result != null)
                        courseId = Convert.ToInt32(result);
                    else
                        throw new Exception("Invalid course name: " + user3.a6);
                }

                string query = @"   
            UPDATE student SET 
                s_name = @s_name,
                s_gender = @s_gender,
                s_mob = @s_mob,
                s_dob = @s_dob,
                did = @did,
                course_id = @course_id,
                status = @status,
                review_dt = @review_dt 
            WHERE 
                s_id = @std_id";

                using (SqlCommand cmd = new SqlCommand(query, con))
                {
                    cmd.Parameters.AddWithValue("@s_name", user3.a1);
                    cmd.Parameters.AddWithValue("@s_gender", user3.a2);
                    cmd.Parameters.AddWithValue("@s_mob", user3.a3);
                    cmd.Parameters.AddWithValue("@s_dob", user3.a4);
                    cmd.Parameters.AddWithValue("@did", did);               
                    cmd.Parameters.AddWithValue("@course_id", courseId);   
                    cmd.Parameters.AddWithValue("@status", user3.a7);
                    cmd.Parameters.AddWithValue("@review_dt", user3.a8);
                    cmd.Parameters.AddWithValue("@std_id", user3.a0);

                    retVal = cmd.ExecuteNonQuery();
                }

                con.Close();
            }
            #endregion
            return retVal;
        }


        [WebMethod]
        public static string Get_ftr_studentdata(users5 emp3)
        {
            string constr = ConfigurationManager.ConnectionStrings["constr"].ConnectionString;
            using (SqlConnection con = new SqlConnection(constr))
            {
                {
                    con.Open();

                    int did = 0;
                    using (SqlCommand getDid = new SqlCommand("SELECT did FROM district WHERE dname = @dname", con))
                    {
                        getDid.Parameters.AddWithValue("@dname", emp3.a0);
                        var result = getDid.ExecuteScalar();
                        if (result != null)
                            did = Convert.ToInt32(result);
                        else
                            throw new Exception("Invalid district name: " + emp3.a0);
                    }

                    int courseId = 0;
                    using (SqlCommand getCid = new SqlCommand("SELECT course_id FROM course WHERE course_name = @cname", con))
                    {
                        getCid.Parameters.AddWithValue("@cname", emp3.a1);
                        var result = getCid.ExecuteScalar();
                        if (result != null)
                            courseId = Convert.ToInt32(result);
                        else
                            throw new Exception("Invalid course name: " + emp3.a1);
                    }
                    //using (SqlCommand cmd = new SqlCommand("SELECT * FROM district where dname='" + emp3.a0 + "'order by ID desc"))
                    if (did == null && courseId == null)
                    {
                        throw new Exception("Invalid id's ");
                    }
                    con.Close();
                 //   string query = "SELECT * FROM student where did = '" + did + "' AND course_id = '" + courseId + "'  ";
                    string query = @"SELECT 
                                    student.s_id,
                                    student.s_name,
                                    student.s_gender,
                                    student.s_mob,
                                    student.s_dob,
                                    student.did,
                                    district.dname AS district_name,
                                    student.course_id,
                                    course.course_name,
                                    student.reg_dt,
                                    student.status,
                                    student.review_dt
                                    FROM 
                                        student
                                    INNER JOIN 
                                        district ON student.did = district.did
                                    INNER JOIN 
                                        course ON student.course_id = course.course_id  
                                    WHERE student.did = @did AND student.course_id = @courseId order by student.s_id desc ";

                    using (SqlCommand cmd = new SqlCommand(query, con))


                    {
                        cmd.Parameters.AddWithValue("@did", did);
                       cmd.Parameters.AddWithValue("@courseId", courseId);

                        cmd.Connection = con;
                        DataSet ds = new DataSet();
                        using (SqlDataAdapter sda = new SqlDataAdapter(cmd))
                        {
                            sda.Fill(ds, "states");
                        }
                        return ds.GetXml();
                    }
                }
            }
        }
    }
}

